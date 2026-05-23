function setupMarketplaceWidgets() {
  if (!window.MarketplaceWidget) {
    window.setTimeout(setupMarketplaceWidgets, 150);
    return;
  }

  window.MarketplaceWidget.setupMarketplaceWidget("card", 31826, "#jetbrains-card");
  window.MarketplaceWidget.setupMarketplaceWidget("install", 31826, "#jetbrains-install-hero");
  window.MarketplaceWidget.setupMarketplaceWidget("install", 31826, "#jetbrains-install-footer");
}

setupMarketplaceWidgets();
