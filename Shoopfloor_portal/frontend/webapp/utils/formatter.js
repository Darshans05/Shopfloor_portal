sap.ui.define([], function () {
    "use strict";
    return {
        statusText: function (sStatus) {
            // custom formatter logic
            return sStatus;
        },
        dateFormatter: function(sDate) {
            if (!sDate) return "";
            return new Date(sDate).toLocaleDateString();
        }
    };
});
