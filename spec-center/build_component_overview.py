"""Build the downloadable Euler overview from the same files the site uses."""

import base64
from functools import cache
import gzip
import json
import mimetypes
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit


DIST = Path(__file__).resolve().parent / "dist"
SHOWCASE = DIST / "component-showcase"
OUTPUT = DIST / "euler-component-overview.html"
QUOTED_PATH = re.compile(
    r"""(?P<quote>["'])(?P<path>(?:\.\.?/)*(?:assets/|vendor/)[^"'<>\r\n]+)(?P=quote)"""
)
CSS_URL = re.compile(r"""url\(\s*(?:(["'])(.*?)\1|([^"'\s)][^)]*?))\s*\)""", re.I)


def local_file(reference, directory):
    parts = urlsplit(reference)
    if parts.scheme or parts.netloc or not parts.path:
        return None
    path = (directory / unquote(parts.path)).resolve()
    if not path.is_relative_to(DIST):
        return None
    if path.is_file():
        return path
    if path.parent == SHOWCASE / "assets/components/src/assets/tag":
        return legacy_tag_paths(path.parent).get(path.name)
    return None


@cache
def legacy_tag_paths(directory):
    # Some original tag SVGs were extracted on Windows with garbled filenames.
    return {
        path.name.encode("gb18030", errors="replace")
        .decode("utf-8", errors="replace")
        .replace("基砀,", "基础,", 1): path
        for path in directory.glob("*.svg")
        if not path.name.isascii()
    }


@cache
def data_url(path, media_type=None):
    media_type = media_type or mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    return f"data:{media_type};base64," + base64.b64encode(path.read_bytes()).decode("ascii")


def embed_css(source, directory):
    def replace(match):
        reference = match[2] or match[3]
        path = local_file(reference, directory)
        suffix = urlsplit(reference).fragment if path else ""
        return f'url("{data_url(path)}{("#" + suffix) if suffix else ""}")' if path else match[0]

    return CSS_URL.sub(replace, source)


def embed_media(source, directory):
    def replace(match):
        path = local_file(match["path"], directory)
        if not path or path.suffix.lower() in {".css", ".html", ".js"}:
            return match[0]
        return f'{match["quote"]}{data_url(path)}{match["quote"]}'

    return QUOTED_PATH.sub(replace, source)


def json_for_html(value):
    return json.dumps(value, ensure_ascii=False).replace("<", r"\u003c")


def bundle_showcase():
    source = (SHOWCASE / "component-showcase.html").read_text(encoding="utf-8-sig")
    dynamic_dirs = (
        "assets/components/src/assets/avatars",
        "assets/components/src/assets/icons/color/入口图标",
        "assets/components/src/assets/icons/color/办公",
        "assets/media/pages/people",
        "vendor/empty-svg",
    )
    dynamic_assets = {
        path.relative_to(SHOWCASE).as_posix(): data_url(path)
        for directory in dynamic_dirs
        for path in sorted((SHOWCASE / directory).iterdir())
        if path.is_file()
    }

    def patch_dynamic_assets(markup):
        expressions = (
            "'assets/components/src/assets/avatars/' + avatarPhotos[index]",
            "'assets/components/src/assets/icons/color/入口图标/' + encodeURIComponent(name) + '.svg'",
            "'assets/media/pages/people/finance-'+(gender==='女'?'female':'male')+'-professional.png'",
            "'vendor/empty-svg/' + name + '.svg'",
        )
        for expression in expressions:
            markup = markup.replace(expression, f"overviewAsset({expression})")
        return markup.replace(
            """'<img src="assets/components/src/assets/icons/color/办公/' + key + '.svg" alt="">'""",
            """'<img src="' + overviewAsset('assets/components/src/assets/icons/color/办公/' + key + '.svg') + '" alt="">'""",
        )

    source = embed_media(patch_dynamic_assets(source), SHOWCASE)

    def stylesheet(match):
        href = re.search(r'\bhref="([^"]+)"', match[0])
        if not href or 'rel="stylesheet"' not in match[0]:
            return match[0]
        path = local_file(href[1], SHOWCASE)
        if not path:
            raise FileNotFoundError(href[1])
        attributes = re.sub(r'\s+(?:href|rel)="[^"]+"', "", match[1]).rstrip(" /")
        return f"<style{attributes}>{embed_css(path.read_text(encoding='utf-8-sig'), path.parent)}</style>"

    source = re.sub(r"<link\b([^>]+)>", stylesheet, source)
    source = re.sub(
        r"(<style\b[^>]*>)(.*?)(</style>)",
        lambda match: match[1] + embed_css(match[2], SHOWCASE) + match[3],
        source,
        flags=re.S,
    )

    def script(match):
        path = local_file(match[2], SHOWCASE)
        if not path:
            raise FileNotFoundError(match[2])
        attributes = match[1] + match[3]
        code = embed_media(patch_dynamic_assets(path.read_text(encoding="utf-8-sig")), SHOWCASE)
        if re.search(r"\bdefer\b", attributes):
            encoded = base64.b64encode(code.encode()).decode("ascii")
            return f'<script{attributes} src="data:text/javascript;base64,{encoded}"></script>'
        code = re.sub(r"</script", lambda _: r"<\/script", code, flags=re.I)
        return f"<script{attributes}>\n{code}\n</script>"

    source = re.sub(r'<script\b([^>]*?)\s+src="([^"]+)"([^>]*)>\s*</script>', script, source)
    asset_script = f"""<script>
const overviewAssets = {json_for_html(dynamic_assets)};
function overviewAsset(path) {{ return overviewAssets[decodeURIComponent(path)] || path; }}
</script>"""
    return source.replace("<head>", "<head>\n" + asset_script, 1)


def main():
    site = (DIST / "index.html").read_text(encoding="utf-8-sig")
    styles = embed_css(re.search(r"<style>(.*?)</style>", site, re.S)[1], DIST)
    items = re.search(r"const showcaseItems = (\[[^\n]+\]);", site)[1]
    icon = data_url(DIST / "asset-icon.png")
    assets = {}

    def reference_asset(match):
        index = assets.setdefault(match[0], len(assets))
        return f"__OVERVIEW_ASSET_{index}__"

    markup = re.sub(r"data:[\w.+/-]+;base64,[\w+/=]+", reference_asset, bundle_showcase())
    bundle = json.dumps([markup, list(assets)], ensure_ascii=False).encode("utf-8")
    showcase = base64.b64encode(gzip.compress(bundle, mtime=0)).decode("ascii")
    output = f"""<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>南方欧拉系统规范组件总览</title>
<style>{styles}</style>
</head>
<body class="board">
<header class="board-top"><nav class="breadcrumb" aria-label="面包屑">
<span><img class="asset-icon" src="{icon}" alt="">规范资产中心</span>
<span>›</span><span>规范目录</span><span>›</span><span>南方欧拉系统规范</span>
<span>›</span><strong>组件总览页</strong>
</nav></header>
<main class="board-body">
<div class="board-hero"><div><h1>南方欧拉系统规范组件总览</h1><p>基础规范、组件示例与设计 Token</p></div>
<input type="search" id="board-search" class="board-search" placeholder="搜索组件或基础规范" aria-label="搜索组件或基础规范"></div>
<div class="board-results" id="board-results" aria-label="搜索结果" hidden></div>
<iframe class="showcase-frame" id="showcase-frame" title="组件规范与示例"></iframe>
</main>
<script id="showcase-source" type="application/octet-stream">{showcase}</script>
<script>
const items = {items};
const frame = document.getElementById('showcase-frame');
const search = document.getElementById('board-search');
const results = document.getElementById('board-results');
frame.addEventListener('load', () => {{
  frame.contentDocument.addEventListener('click', event => {{
    const link = event.target.closest('.nav a[href^="#"]');
    if (!link) return;
    const target = frame.contentDocument.getElementById(link.hash.slice(1));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView();
  }});
}});
async function loadShowcase() {{
  const encoded = document.getElementById('showcase-source').textContent;
  const bytes = Uint8Array.from(atob(encoded), character => character.charCodeAt(0));
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
  const [markup, assets] = await new Response(stream).json();
  frame.srcdoc = markup.replace(/__OVERVIEW_ASSET_([0-9]+)__/g, (_, index) => assets[index]);
}}
if (window.parent !== window && new URLSearchParams(location.search).get('download') === '1') {{
  const sendDownload = () => {{
    const file = new Blob(['<!doctype html>', document.documentElement.outerHTML], {{
      type: 'application/octet-stream'
    }});
    window.parent.postMessage({{type: 'component-overview-download', file}}, '*');
  }};
  document.addEventListener('DOMContentLoaded', sendDownload, {{once: true}});
}} else {{
  loadShowcase().catch(() => {{
    frame.srcdoc = '<p>无法加载组件总览，请用新版浏览器重新打开此文件。</p>';
  }});
}}
search.addEventListener('input', () => {{
  const query = search.value.trim().toLowerCase();
  results.hidden = !query;
  results.replaceChildren();
  if (!query) return;
  for (const item of items) {{
    if (![item.label, item.id, item.keywords].join(' ').toLowerCase().includes(query)) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'light';
    button.textContent = item.label;
    button.addEventListener('click', () => {{
      frame.contentDocument?.getElementById(item.id)?.scrollIntoView();
      search.value = '';
      search.focus();
      results.hidden = true;
    }});
    results.append(button);
  }}
  if (!results.children.length) {{
    const message = document.createElement('p');
    message.textContent = '没有找到匹配的组件。';
    results.append(message);
  }}
}});
</script>
</body>
</html>
"""
    OUTPUT.write_text(output, encoding="utf-8", newline="\n")
    print(f"{OUTPUT.name}: {OUTPUT.stat().st_size:,} bytes")


if __name__ == "__main__":
    main()
