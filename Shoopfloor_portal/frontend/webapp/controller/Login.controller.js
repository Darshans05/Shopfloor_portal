sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel"
], function (Controller, MessageToast, JSONModel) {
    "use strict";

    return Controller.extend("com.shopfloor.maintenance.controller.Login", {
        onInit: function () {
            var oModel = new JSONModel({
                username: "",
                password: ""
            });
            this.getView().setModel(oModel);
        },

        onLoginPress: function () {
            var oModel = this.getView().getModel();
            var sUsername = oModel.getProperty("/username");
            var sPassword = oModel.getProperty("/password");

            if (!sUsername || !sPassword) {
                MessageToast.show("Please enter both username and password.");
                return;
            }

            var oView = this.getView();
            oView.setBusy(true);

            // Call Node.js Backend API
            fetch("http://localhost:3000/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: sUsername,
                    password: sPassword
                })
            })
            .then(response => response.json())
            .then(data => {
                oView.setBusy(false);
                if (data.success) {
                    MessageToast.show("Login successful!");
                    var oRouter = this.getOwnerComponent().getRouter();
                    oRouter.navTo("RouteDashboard");
                } else {
                    MessageToast.show(data.error || "Login failed.");
                }
            })
            .catch(error => {
                oView.setBusy(false);
                MessageToast.show("Error connecting to server.");
                console.error(error);
            });
        }
    });
});
