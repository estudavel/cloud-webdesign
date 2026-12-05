"""Serve diagram assets over loopback when Cloud blocks file navigation."""
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Thread
from urllib.parse import quote


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass


@contextmanager
def diagram_url(source, use_http):
    source = source.resolve()
    if not use_http:
        yield source.as_uri() + "?motion=static"
        return

    handler = partial(QuietHandler, directory=source.parent)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}/{quote(source.name)}?motion=static"
        finally:
            server.shutdown()
            thread.join()
