if (typeof(SiebelAppFacade.VHAPrepaymentProcessingViewPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.VHAPrepaymentProcessingViewPR");
 define("siebel/custom/VHAPrepaymentProcessingViewPR", ["siebel/viewpr", "siebel/custom/VFTaskSessionFormAppletTBUIPR"],
  function () {
   SiebelAppFacade.VHAPrepaymentProcessingViewPR = (function () {

    function VHAPrepaymentProcessingViewPR(pm) {
     SiebelAppFacade.VHAPrepaymentProcessingViewPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(VHAPrepaymentProcessingViewPR, SiebelAppFacade.ViewPR);

    VHAPrepaymentProcessingViewPR.prototype.Init = function () {
     // Init is called each time the object is initialised.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHAPrepaymentProcessingViewPR.superclass.Init.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHAPrepaymentProcessingViewPR.prototype.ShowUI = function () {
     // ShowUI is called when the object is initially laid out.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHAPrepaymentProcessingViewPR.superclass.ShowUI.apply(this, arguments);
     var quoteid = SiebelApp.S_App.GetActiveView().GetAppletMap()['VF Task Session Form Applet OUI – SSJ'].GetBusComp("VF Capture Customer Details TBC").GetFieldValue("Order Number");
	 

	 $('#quotenumber').text(quoteid);
    }

    VHAPrepaymentProcessingViewPR.prototype.BindData = function (bRefresh) {
     // BindData is called each time the data set changes.
     // This is where you'll bind that data to user interface elements you might have created in ShowUI
     // Add code here that should happen before default processing
     SiebelAppFacade.VHAPrepaymentProcessingViewPR.superclass.BindData.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHAPrepaymentProcessingViewPR.prototype.BindEvents = function () {
     // BindEvents is where we add UI event processing.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHAPrepaymentProcessingViewPR.superclass.BindEvents.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHAPrepaymentProcessingViewPR.prototype.EndLife = function () {
     // EndLife is where we perform any required cleanup.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHAPrepaymentProcessingViewPR.superclass.EndLife.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    return VHAPrepaymentProcessingViewPR;
   }()
  );
  return "SiebelAppFacade.VHAPrepaymentProcessingViewPR";
 })
}