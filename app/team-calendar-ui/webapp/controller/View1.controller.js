sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/Fragment",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageBox",
    "sap/m/MessageToast"
], function (Controller, Fragment, JSONModel, MessageBox, MessageToast) {
    "use strict";

    return Controller.extend("team.teamcalendarui.controller.View1", {

        onInit: function () {

            // JSON Model for Employee Creation (MVC Pattern)
            var oCreateEmployeeModel = new JSONModel({
                employeeId: "",
                name: "",
                email: "",
                phoneNo: "",
                dateOfJoining: null,
                workLocation: "",
                salary: null,
                photo: "",
                role: ""
            });

            this.getView().setModel(oCreateEmployeeModel, "createEmployee");
        },

        onAddEmployee: function () {

            var oView = this.getView();

            if (!this._oDialog) {
                Fragment.load({
                    id: oView.getId(),
                    name: "team.teamcalendarui.view.fragments.AddEmployee",
                    controller: this
                }).then(function (oDialog) {
                    this._oDialog = oDialog;
                    oView.addDependent(oDialog);
                    this._oDialog.open();
                }.bind(this));
            } else {
                this._oDialog.open();
            }
        },

        onSaveEmployee: async function () {

            var oModel = this.getView().getModel();
            var oCreateModel = this.getView().getModel("createEmployee");
            var oData = { ...oCreateModel.getData() }; // clone

            if (!oData.employeeId || !oData.name) {
                MessageBox.error("Employee ID and Name are required.");
                return;
            }

            // 🔥 IMPORTANT FIX
            if (oData.dateOfJoining) {
                var oDate = new Date(oData.dateOfJoining);
                oData.dateOfJoining = oDate.toISOString().split("T")[0];
            }

            try {

                var oBinding = oModel.bindList("/Employees");
                var oContext = oBinding.create(oData);

                await oContext.created();

                MessageToast.show("Employee created successfully");

                oBinding.refresh();

                this._oDialog.close();

            } catch (oError) {
                MessageBox.error("Error creating employee");
            }
        },

        onCancelDialog: function () {
            this._oDialog.close();
        }

    });
});