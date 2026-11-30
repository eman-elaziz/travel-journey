function matchRoute(pathname, routes) {
  for (const route of routes) {
    const routeSegments = route.path.split("/");
    const pathSegments = pathname.split("/");

    if (routeSegments.length !== pathSegments.length) {
      continue;
    }

    const params = {};
    let matches = true;

    for (let i = 0; i < routeSegments.length; i++) {
      const routeSegment = routeSegments[i];
      const pathSegment = pathSegments[i];

      if (routeSegment.startsWith(":")) {
        const paramName = routeSegment.slice(1);
        params[paramName] = decodeURIComponent(pathSegment);
      } else if (routeSegment !== pathSegment) {
        matches = false;
        break;
      }
    }

    if (matches) {
      return { route, params };
    }
  }

  return null;
}

export function createRouter(routes, render) {
  function handleRouteChange() {
    const match = matchRoute(window.location.pathname, routes);

    render(match?.route ?? null, match?.params ?? {});
  }

  function navigate(path) {
    if (path === window.location.pathname) {
      handleRouteChange();
      return;
    }

    window.history.pushState({}, "", path);
    handleRouteChange();
  }

  document.addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const link = event.target.closest("a[href]");

    if (!link || link.target === "_blank" || link.hasAttribute("download")) {
      return;
    }

    const url = new URL(link.href, window.location.origin);

    if (
      url.origin !== window.location.origin ||
      (url.pathname === window.location.pathname &&
        url.search === window.location.search &&
        url.hash === window.location.hash)
    ) {
      return;
    }

    event.preventDefault();
    navigate(url.pathname + url.search + url.hash);
  });

  window.addEventListener("popstate", handleRouteChange);

  handleRouteChange();

  return { navigate };
}
