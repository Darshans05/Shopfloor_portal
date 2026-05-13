sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History"
], function (Controller, History) {
    "use strict";

    return Controller.extend("com.shopfloor.maintenance.controller.Dashboard", {
        onInit: function () {
        },

        onNavToPlannedOrder: function () {
            this.getOwnerComponent().getRouter().navTo("RoutePlannedOrder");
        },

        onNavToProductionOrder: function () {
            this.getOwnerComponent().getRouter().navTo("RouteProductionOrder");
        },

        onLogoutPress: function () {
            this.getOwnerComponent().getRouter().navTo("RouteLogin");
        }
    });
});
