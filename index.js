export default {
  fetch() {
    return new Response('GW80_INSTALL_CHECK_20261224\n', {
      headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
    });
  },
};
