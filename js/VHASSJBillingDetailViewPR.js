if (typeof(SiebelAppFacade.VHASSJBillingDetailViewPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.VHASSJBillingDetailViewPR");
 define("siebel/custom/VHASSJBillingDetailViewPR", ["siebel/viewpr","siebel/custom/VHASSJValidations"],
  function () {
   SiebelAppFacade.VHASSJBillingDetailViewPR = (function () {

    function VHASSJBillingDetailViewPR(pm) {
     SiebelAppFacade.VHASSJBillingDetailViewPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(VHASSJBillingDetailViewPR, SiebelAppFacade.ViewPR);

    VHASSJBillingDetailViewPR.prototype.Init = function () {
     // Init is called each time the object is initialised.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHASSJBillingDetailViewPR.superclass.Init.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHASSJBillingDetailViewPR.prototype.ShowUI = function () {
     // ShowUI is called when the object is initially laid out.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHASSJBillingDetailViewPR.superclass.ShowUI.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHASSJBillingDetailViewPR.prototype.BindData = function (bRefresh) {
     // BindData is called each time the data set changes.
     // This is where you'll bind that data to user interface elements you might have created in ShowUI
     // Add code here that should happen before default processing
     SiebelAppFacade.VHASSJBillingDetailViewPR.superclass.BindData.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHASSJBillingDetailViewPR.prototype.BindEvents = function () {
     // BindEvents is where we add UI event processing.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHASSJBillingDetailViewPR.superclass.BindEvents.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHASSJBillingDetailViewPR.prototype.EndLife = function () {
     // EndLife is where we perform any required cleanup.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHASSJBillingDetailViewPR.superclass.EndLife.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    return VHASSJBillingDetailViewPR;
   }()
  );
  return "SiebelAppFacade.VHASSJBillingDetailViewPR";
 })
}