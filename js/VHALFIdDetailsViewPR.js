if (typeof(SiebelAppFacade.VHALFIdDetailsViewPR) === "undefined") {

    SiebelJS.Namespace("SiebelAppFacade.VHALFIdDetailsViewPR");
    define("siebel/custom/VHALFIdDetailsViewPR", ["siebel/viewpr", "siebel/custom/VHASSJValidations"],
        function() {
            SiebelAppFacade.VHALFIdDetailsViewPR = (function() {

                function VHALFIdDetailsViewPR(pm) {
                    SiebelAppFacade.VHALFIdDetailsViewPR.superclass.constructor.apply(this, arguments);
                }

                SiebelJS.Extend(VHALFIdDetailsViewPR, SiebelAppFacade.ViewPR);

                function onChangeHandler() {
                    var applets = ["VHA SSJ Postpay Capture ID Details Applet", "VHA SSJ Postpay Capture SecondaryID Details Applet", "VHA SSJ Postpay Capture Offer ID Details Applet", "VHA SSJ Postpay Capture ID Passport Details Applet", "VHA SSJ Postpay Capture ID Drivers License Details Applet", "VHA SSJ Postpay Capture ID International Passport Details Applet", "VHA SSJ Postpay Capture PA Card TBUI Applet", "VHA SSJ Postpay Capture Offer ID TBUI Applet"];

                    applets.forEach(function(applet) {
                        var sApplet = SiebelApp.S_App.GetActiveView().GetAppletMap()[applet];
                        if (sApplet)
                            sApplet.GetPModel().AttachPMBinding("FieldChange", handleFieldChange, {
                                sequence: true,
                                scope: this
                            });
                    });
                }

                function handleFieldChange(control, value) {
                    var fieldName = control.GetName();
                    var uiName = control.GetDisplayName();
                    uiName = uiName.split("<IMG")[0];

                    var fieldValue = value;
                    var ele = $(".FormItemVertical").find("span:contains('" + uiName + "')").parent().find('input');

                    if ($(ele).length == 0)
                        ele = $(".FormItemVertical").find("span:contains('" + uiName + "')").parent().parent().find('input');

                    var areaLabbeldBy = $(ele).attr("aria-labelledby");

                    if (fieldName === "IdType" || fieldName === "SecondaryIdType" || fieldName === "OfferIdType") {
                        setTimeout(function() {
                            onChangeHandler();
                        }.bind(this), 500); // Delay to allow toggle to complete
                    }

                    if (fieldName === "PassportNumber")
                        validatePassportNumber(fieldValue, ele, areaLabbeldBy);

                    if (fieldName === "LicenseNumber")
                        validateDLNumber(fieldValue, ele, areaLabbeldBy);
                }

                VHALFIdDetailsViewPR.prototype.Init = function() {
                    SiebelAppFacade.VHALFIdDetailsViewPR.superclass.Init.apply(this, arguments);
                    onChangeHandler();
                }

                VHALFIdDetailsViewPR.prototype.ShowUI = function() {
                    SiebelAppFacade.VHALFIdDetailsViewPR.superclass.ShowUI.apply(this, arguments);
					$("#Message_Label_3").parent().attr("style", "text-align: left;");
                }

                VHALFIdDetailsViewPR.prototype.BindData = function(bRefresh) {
                    SiebelAppFacade.VHALFIdDetailsViewPR.superclass.BindData.apply(this, arguments);
                }

                VHALFIdDetailsViewPR.prototype.BindEvents = function() {
                    SiebelAppFacade.VHALFIdDetailsViewPR.superclass.BindEvents.apply(this, arguments);

                    $(".IDEditTypeContainer").find("button[title='ID Selection Form Applet:Edit']").off().on("click", function() {
                        var appletMap = SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA SSJ Postpay Capture ID Details Applet'];
                        var PM = appletMap.GetPModel();
                        var bc = PM.Get("GetBusComp");
                        bc.SetFieldValue("Primary ID Type", "Passport");
                        bc.WriteRecord();
                        $(".IDEditTypeContainer").parent().hide();
                    });
                }

                VHALFIdDetailsViewPR.prototype.EndLife = function() {
                    SiebelAppFacade.VHALFIdDetailsViewPR.superclass.EndLife.apply(this, arguments);
                }

                return VHALFIdDetailsViewPR;
            }());
            return "SiebelAppFacade.VHALFIdDetailsViewPR";
        })
}