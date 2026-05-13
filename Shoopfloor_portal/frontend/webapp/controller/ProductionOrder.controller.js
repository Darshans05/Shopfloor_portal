sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
    "use strict";

    return Controller.extend("com.shopfloor.maintenance.controller.ProductionOrder", {
        onInit: function () {
            var oFilterModel = new JSONModel({
                month: "04",
                year: "2026"
            });
            this.getView().setModel(oFilterModel, "filterModel");

            var oDataModel = new JSONModel([]);
            this.getView().setModel(oDataModel);
        },

        onNavBack: function () {
            var oHistory = sap.ui.core.routing.History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();

            if (sPreviousHash !== undefined) {
                window.history.go(-1);
            } else {
                this.getOwnerComponent().getRouter().navTo("RouteDashboard", {}, true);
            }
        },

        onSearch: function () {
            var oFilterModel = this.getView().getModel("filterModel");
            var sMonth = oFilterModel.getProperty("/month");
            var sYear = oFilterModel.getProperty("/year");

            if (!sMonth || !sYear) {
                MessageToast.show("Please select both month and year.");
                return;
            }

            var oTable = this.byId("productionOrderTable");
            oTable.setBusy(true);

            fetch(`http://localhost:3000/api/production-orders?month=${sMonth}&year=${sYear}`)
                .then(response => response.json())
                .then(data => {
                    oTable.setBusy(false);
                    if (data.success) {
                        var aResults = data.data.results || data.data || [];
                        var oMonthSelect = this.byId("monthSelect");
                        var sMonthText = oMonthSelect.getSelectedItem() ? oMonthSelect.getSelectedItem().getText() : sMonth;
                        
                        aResults.forEach(function(item) {
                            item.Zyear = sYear;
                            item.Zmonth = sMonthText;
                        });
                        
                        this.getView().getModel().setProperty("/", aResults);
                    } else {
                        MessageToast.show(data.error || "Failed to fetch data.");
                    }
                })
                .catch(error => {
                    oTable.setBusy(false);
                    MessageToast.show("Error connecting to server.");
                });
        },

        formatQuantity: function (sQuantity, sUnit) {
            if (!sQuantity) return "";
            var fNum = parseFloat(sQuantity);
            var sFormatted = isNaN(fNum) ? sQuantity : fNum.toString();
            return sUnit ? `${sFormatted} ${sUnit}` : sFormatted;
        },

        formatDate: function (sDate) {
            if (!sDate) return "";
            var oDate;
            // Handle SAP OData v2 JSON Date format: "/Date(1234567890)/"
            if (typeof sDate === "string" && sDate.indexOf("/Date(") === 0) {
                var iMs = parseInt(sDate.substring(6, sDate.length - 2), 10);
                oDate = new Date(iMs);
            } else {
                oDate = new Date(sDate);
            }
            
            if (isNaN(oDate.getTime())) return String(sDate);
            
            var oOptions = { year: 'numeric', month: 'short', day: '2-digit' };
            return oDate.toLocaleDateString('en-US', oOptions);
        },

        formatStatusState: function (sStatus) {
            if (!sStatus) return "None";
            var sLower = sStatus.toLowerCase();
            if (sLower.includes("created") || sLower.includes("released")) {
                return "Success";
            } else if (sLower.includes("not checked") || sLower.includes("not updated") || sLower.includes("warning")) {
                return "Warning";
            } else if (sLower.includes("error") || sLower.includes("failed")) {
                return "Error";
            } else if (sLower.includes("committed") || sLower.includes("calculation")) {
                return "Information";
            }
            return "None";
        }
    });
});
