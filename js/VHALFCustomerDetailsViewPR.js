 if (typeof(SiebelAppFacade.VHALFCustomerDetailsViewPR) === "undefined") {

     SiebelJS.Namespace("SiebelAppFacade.VHALFCustomerDetailsViewPR");
     define("siebel/custom/VHALFCustomerDetailsViewPR", ["siebel/viewpr", "siebel/custom/VHASSJValidations"],
         function() {
             SiebelAppFacade.VHALFCustomerDetailsViewPR = (function() {

                 function VHALFCustomerDetailsViewPR(pm) {
                     SiebelAppFacade.VHALFCustomerDetailsViewPR.superclass.constructor.apply(this, arguments);
                 }
                 SiebelJS.Extend(VHALFCustomerDetailsViewPR, SiebelAppFacade.ViewPR);

                 VHALFCustomerDetailsViewPR.prototype.Init = function() {
                     SiebelAppFacade.VHALFCustomerDetailsViewPR.superclass.Init.apply(this, arguments);
                 }

                 function hideButtons() {
                     var btRAF = $(".ValidateRAF").parent().next().find("button");
                     var btABN = $(".ValidateABN").parent().next().find("button");
                     if (btRAF)
                         $(btRAF).hide();
                     if (btABN)
                         $(btABN).hide();
                 }

                 function buttonEvents() {
                     $(".ValidateRAF").off().on("click", function(e) {
                         $(this).parent().next().find("button").click();
                     });

                     $(".ValidateABN").off().on("click", function(e) {
                         $(this).parent().next().find("button").click();
                     });
                 }

                 function editButton() {
                     $("button.siebui-icon-editrecordnew").off().on("click", function(e) {
                         hideButtons();
                         buttonEvents();
                     });
                 }

                 function onChangeHandler() {
                     var targetAppletNames = [
                         "VHA SSJ Capture Customer Details Toggle Form Applet Person TBUI",
                         "VHA Capture Customer Details Toggle Form Applet Corporate OUI - SSJ",
                         "VHA Capture Customer Details Toggle Form Applet Person OUI Shipment - SSJ",
                         "VHA Capture Customer Details Toggle Form Applet Corporate OUI Shipment -SSJ",
                         "VHA SSJ Exst Capture Customer Details Edit Toggle Form Applet Person TBUI",
                         "VHA Exst Capture Customer Details Toggle Form Applet Corporate OUI - SSJ"
                     ];
                     var appletMap = SiebelApp.S_App.GetActiveView().GetAppletMap();
                     targetAppletNames.forEach(function(appletName) {
                         var applet = appletMap[appletName];
                         if (applet) {
                             applet.GetPModel().AttachPMBinding("FieldChange", handleFieldChange, {
                                 sequence: true,
                                 scope: this
                             });
                         }

                     });
                 }

                 function handleFieldChange(control, value) {
                     var fieldName = control.GetName();
                     var uiName = control.GetDisplayName();
                     uiName = uiName.split("<IMG")[0];

                     var fieldValue = value;
                     var ele = $(".FormItemVertical").find("span:contains('" + uiName + "')").parent().find('input');
                     var areaLabbeldBy = $(ele).attr("aria-labelledby");

                     if (fieldName === "Customer Segment" || fieldName === "Shipment Address Primary") {
                         setTimeout(function() {
                             onChangeHandler();
                             hideButtons();
                             editButton();
                             buttonEvents();
                         }.bind(this), 500); // Delay to allow toggle to complete
                     }

                     if (fieldName === "First Name" || fieldName === "Middle Name" || fieldName === "Last Name") {
                         var msg = checkSpecialChar(fieldName, fieldValue);
                         if (msg != "") {
                             showError(ele, msg, areaLabbeldBy);
                         } else {
                             removeError(ele, areaLabbeldBy);
                         }
                     }
                     if (fieldName == "Home Phone")
                         contactValidation(fieldValue, ele, areaLabbeldBy);

                     if (fieldName == "Email Address")
                         emailValidation(fieldValue, ele, areaLabbeldBy);

                     if (fieldName == "VF ABN Status") {
                         var ABNStatus = fieldValue.toUpperCase(fieldValue);
                         var img = "";
                         if (ABNStatus == "ACTIVE")
                             img = "images/custom/vha-ign-ActiveGreenTick10_10.svg";
                         else
                             img = "images/custom/exclamationCircleIcon10_10.svg";

                         var inpEle = $("input[aria-label='ABN Status']");
                         var imgEle = $(inpEle).parent().find("span.vha-ssj-statusimg");
                         $(imgEle).empty();
                         $(imgEle).append("<img src='" + img + "'>" + fieldValue);
                         $(inpEle).hide();
                     }
                 }

                 VHALFCustomerDetailsViewPR.prototype.ShowUI = function() {
                     SiebelAppFacade.VHALFCustomerDetailsViewPR.superclass.ShowUI.apply(this, arguments);

                     setTimeout(function() {
                         hideButtons();
                         buttonEvents();
                         onChangeHandler();
                         editButton();
                     }, 100);
                 }

                 VHALFCustomerDetailsViewPR.prototype.BindData = function(bRefresh) {
                     SiebelAppFacade.VHALFCustomerDetailsViewPR.superclass.BindData.apply(this, arguments);
                 }

                 VHALFCustomerDetailsViewPR.prototype.BindEvents = function() {
                     SiebelAppFacade.VHALFCustomerDetailsViewPR.superclass.BindEvents.apply(this, arguments);
                 }

                 VHALFCustomerDetailsViewPR.prototype.EndLife = function() {
                     SiebelAppFacade.VHALFCustomerDetailsViewPR.superclass.EndLife.apply(this, arguments);
                 }

                 return VHALFCustomerDetailsViewPR;
             }());
             return "SiebelAppFacade.VHALFCustomerDetailsViewPR";
         })
 }