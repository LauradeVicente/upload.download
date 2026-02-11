sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/m/MessageBox",
    "sap/m/Dialog",
    "sap/m/List",
    "sap/m/StandardListItem",
    "sap/m/Button",
    "sap/ui/core/Fragment"
], (Controller, MessageToast, MessageBox, Dialog, List, StandardListItem, Button, Fragment) => {
    "use strict";

    return Controller.extend("fiori.upload.download.controller.main", {
        onInit() {
            this._wizard = this.byId("fileUploadWizard");
            this._oFileUploader = this.byId("fileUploader");
            this._selectedCountry = null;
        },

        // Evento cuando se selecciona un archivo
        onFileChange(oEvent) {
            const oFileUploader = oEvent.getSource();
            const sFileName = oFileUploader.getValue();
            
            if (sFileName) {
                MessageToast.show(this.getView().getModel("i18n").getResourceBundle().getText("fileUploadSuccess"));
                // Habilitar botón siguiente
                this.byId("wizardNextBtn").setEnabled(true);
                // Marcar el paso como validado
                this.byId("step1").setValidated(true);
            } else {
                this.byId("wizardNextBtn").setEnabled(false);
                this.byId("step1").setValidated(false);
            }
        },

        // Evento cuando se completa la carga
        onUploadComplete(oEvent) {
            const iStatus = oEvent.getParameter("status");
            const oResourceBundle = this.getView().getModel("i18n").getResourceBundle();
            
            if (iStatus === 200) {
                MessageToast.show(oResourceBundle.getText("fileUploadSuccess"));
            } else {
                MessageBox.error(oResourceBundle.getText("fileUploadError"));
            }
        },

        // Descargar plantilla
        onDownloadTemplate() {
            const oResourceBundle = this.getView().getModel("i18n").getResourceBundle();
            
            // Crear el diálogo si no existe
            if (!this._oCountryDialog) {
                this._oCountryDialog = new Dialog({
                    title: oResourceBundle.getText("dialogTitle"),
                    contentWidth: "400px",
                    content: [
                        new sap.m.Text({
                            text: oResourceBundle.getText("dialogSelectCountry")
                        }).addStyleClass("sapUiSmallMargin"),
                        new List({
                            mode: "SingleSelectMaster",
                            selectionChange: this.onCountrySelect.bind(this),
                            items: [
                                new StandardListItem({
                                    title: oResourceBundle.getText("countrySpain"),
                                    icon: "sap-icon://flag",
                                    type: "Active",
                                    customData: [new sap.ui.core.CustomData({
                                        key: "country",
                                        value: "ES"
                                    })]
                                }),
                                new StandardListItem({
                                    title: oResourceBundle.getText("countryPortugal"),
                                    icon: "sap-icon://flag",
                                    type: "Active",
                                    customData: [new sap.ui.core.CustomData({
                                        key: "country",
                                        value: "PT"
                                    })]
                                }),
                                new StandardListItem({
                                    title: oResourceBundle.getText("countryItaly"),
                                    icon: "sap-icon://flag",
                                    type: "Active",
                                    customData: [new sap.ui.core.CustomData({
                                        key: "country",
                                        value: "IT"
                                    })]
                                }),
                                new StandardListItem({
                                    title: oResourceBundle.getText("countryPeru"),
                                    icon: "sap-icon://flag",
                                    type: "Active",
                                    customData: [new sap.ui.core.CustomData({
                                        key: "country",
                                        value: "PE"
                                    })]
                                }),
                                new StandardListItem({
                                    title: oResourceBundle.getText("countryColombia"),
                                    icon: "sap-icon://flag",
                                    type: "Active",
                                    customData: [new sap.ui.core.CustomData({
                                        key: "country",
                                        value: "CO"
                                    })]
                                }),
                                new StandardListItem({
                                    title: oResourceBundle.getText("countryBrazil"),
                                    icon: "sap-icon://flag",
                                    type: "Active",
                                    customData: [new sap.ui.core.CustomData({
                                        key: "country",
                                        value: "BR"
                                    })]
                                })
                            ]
                        })
                    ],
                    beginButton: new Button({
                        text: oResourceBundle.getText("download"),
                        type: "Emphasized",
                        press: () => {
                            if (this._selectedCountry) {
                                this._downloadExcelTemplate(this._selectedCountry);
                                this._oCountryDialog.close();
                            } else {
                                MessageBox.warning(oResourceBundle.getText("noCountrySelected"));
                            }
                        }
                    }),
                    endButton: new Button({
                        text: oResourceBundle.getText("close"),
                        press: () => {
                            this._oCountryDialog.close();
                        }
                    }),
                    afterClose: () => {
                        this._selectedCountry = null;
                    }
                });
                
                this.getView().addDependent(this._oCountryDialog);
            }
            
            this._oCountryDialog.open();
        },

        // Evento cuando se selecciona un país
        onCountrySelect(oEvent) {
            const oSelectedItem = oEvent.getParameter("listItem");
            this._selectedCountry = {
                code: oSelectedItem.data("country"),
                name: oSelectedItem.getTitle()
            };
        },

        // Generar y descargar archivo Excel
        _downloadExcelTemplate(oCountry) {
            const oResourceBundle = this.getView().getModel("i18n").getResourceBundle();
            
            // Crear contenido HTML para Excel
            const htmlContent = `
                <html xmlns:o="urn:schemas-microsoft-com:office:office" 
                      xmlns:x="urn:schemas-microsoft-com:office:excel" 
                      xmlns="http://www.w3.org/TR/REC-html40">
                <head>
                    <meta charset="UTF-8">
                    <!--[if gte mso 9]>
                    <xml>
                        <x:ExcelWorkbook>
                            <x:ExcelWorksheets>
                                <x:ExcelWorksheet>
                                    <x:Name>Plantilla</x:Name>
                                    <x:WorksheetOptions>
                                        <x:DisplayGridlines/>
                                    </x:WorksheetOptions>
                                </x:ExcelWorksheet>
                            </x:ExcelWorksheets>
                        </x:ExcelWorkbook>
                    </xml>
                    <![endif]-->
                </head>
                <body>
                    <table border="1">
                        <thead>
                            <tr style="background-color: #4CAF50; color: white; font-weight: bold;">
                                <th>País</th>
                                <th>Código</th>
                                <th>Nombre</th>
                                <th>Apellido</th>
                                <th>Email</th>
                                <th>Teléfono</th>
                                <th>Dirección</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>${oCountry.name}</td>
                                <td>${oCountry.code}</td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td>${oCountry.name}</td>
                                <td>${oCountry.code}</td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                                <td></td>
                            </tr>
                        </tbody>
                    </table>
                </body>
                </html>
            `;
            
            // Crear blob y descargar
            const blob = new Blob([htmlContent], { 
                type: "application/vnd.ms-excel;charset=utf-8;" 
            });
            const link = document.createElement("a");
            const url = URL.createObjectURL(blob);
            
            link.setAttribute("href", url);
            link.setAttribute("download", `Plantilla_${oCountry.name}_${oCountry.code}.xls`);
            link.style.visibility = "hidden";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            
            MessageToast.show(oResourceBundle.getText("templateDownloadSuccess") + " - " + oCountry.name);
        },

        // Navegar al siguiente paso
        onWizardNext() {
            const iCurrentStep = this._wizard.getProgress();
            const oCurrentStep = this._wizard.getSteps()[iCurrentStep - 1];
            
            if (iCurrentStep === 1) {
                // Validar que se haya seleccionado un archivo
                if (!this._oFileUploader.getValue()) {
                    const oResourceBundle = this.getView().getModel("i18n").getResourceBundle();
                    MessageBox.warning(oResourceBundle.getText("noFileSelected"));
                    return;
                }
            }
            
            this._wizard.nextStep();
            this._updateWizardButtons();
        },

        // Navegar al paso anterior
        onWizardBack() {
            this._wizard.previousStep();
            this._updateWizardButtons();
        },

        // Cuando se activa un paso
        onWizardStepActivate(oEvent) {
            const iStepNumber = this._wizard.getProgress();
            
            // Simular validación para paso 2
            if (iStepNumber === 2) {
                this._performUserValidation();
            }
            
            // Simular validación para paso 3
            if (iStepNumber === 3) {
                this._performSystemValidation();
            }
            
            this._updateWizardButtons();
        },

        // Completar wizard
        onWizardComplete() {
            MessageBox.success("¡Proceso completado exitosamente!");
        },

        // Finalizar wizard
        onWizardFinish() {
            this.onWizardComplete();
            // Reiniciar el wizard
            this._wizard.discardProgress(this._wizard.getSteps()[0]);
            this._oFileUploader.clear();
            this._updateWizardButtons();
        },

        // Cancelar wizard
        onCancelWizard() {
            MessageBox.confirm(
                "¿Está seguro que desea cancelar el proceso?",
                {
                    onClose: (oAction) => {
                        if (oAction === MessageBox.Action.OK) {
                            this._wizard.discardProgress(this._wizard.getSteps()[0]);
                            this._oFileUploader.clear();
                            this._updateWizardButtons();
                        }
                    }
                }
            );
        },

        // Actualizar estado de botones
        _updateWizardButtons() {
            const iCurrentStep = this._wizard.getProgress();
            const iTotalSteps = this._wizard.getSteps().length;
            const oCurrentStep = this._wizard.getSteps()[iCurrentStep - 1];
            
            // Botón anterior
            this.byId("wizardBackBtn").setEnabled(iCurrentStep > 1);
            
            // Botón siguiente
            const bNextEnabled = iCurrentStep < iTotalSteps && oCurrentStep.getValidated();
            this.byId("wizardNextBtn").setEnabled(bNextEnabled);
            this.byId("wizardNextBtn").setVisible(iCurrentStep < iTotalSteps);
            
            // Botón finalizar
            const bFinishVisible = iCurrentStep === iTotalSteps && oCurrentStep.getValidated();
            this.byId("wizardFinishBtn").setVisible(bFinishVisible);
        },

        // Simular validación de usuario
        _performUserValidation() {
            const oBusyIndicator = this.byId("userValidationBusy");
            const oMessageStrip = this.byId("userValidationMessage");
            const oStep = this.byId("step2");
            
            oBusyIndicator.setVisible(true);
            oMessageStrip.setVisible(false);
            
            // Simular proceso de validación
            setTimeout(() => {
                oBusyIndicator.setVisible(false);
                oMessageStrip.setText("Validación de usuario completada correctamente");
                oMessageStrip.setType("Success");
                oMessageStrip.setVisible(true);
                oStep.setValidated(true);
                this._updateWizardButtons();
            }, 2000);
        },

        // Simular validación del sistema
        _performSystemValidation() {
            const oBusyIndicator = this.byId("systemValidationBusy");
            const oMessageStrip = this.byId("systemValidationMessage");
            const oStep = this.byId("step3");
            
            oBusyIndicator.setVisible(true);
            oMessageStrip.setVisible(false);
            
            // Simular proceso de validación
            setTimeout(() => {
                oBusyIndicator.setVisible(false);
                oMessageStrip.setText("Validación del sistema completada correctamente");
                oMessageStrip.setType("Success");
                oMessageStrip.setVisible(true);
                oStep.setValidated(true);
                this._updateWizardButtons();
            }, 2000);
        }
    });
});