// Preserve previously shared section URLs after the new homepage replaces index.html.
if ((location.pathname.endsWith('/') || location.pathname.endsWith('/index.html')) &&
    ['#work', '#glass-box', '#lab', '#about'].includes(location.hash)) {
  location.replace('legacy.html' + location.hash);
}
