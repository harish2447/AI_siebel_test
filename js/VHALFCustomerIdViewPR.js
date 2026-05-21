
if (typeof(SiebelAppFacade.VHALFCustomerIdViewPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.VHALFCustomerIdViewPR");
 define("siebel/custom/VHALFCustomerIdViewPR", ["siebel/viewpr"],
  function () {
   SiebelAppFacade.VHALFCustomerIdViewPR = (function () {

    function VHALFCustomerIdViewPR(pm) {
     SiebelAppFacade.VHALFCustomerIdViewPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(VHALFCustomerIdViewPR, SiebelAppFacade.ViewPR);

    VHALFCustomerIdViewPR.prototype.Init = function () {
     // Init is called each time the object is initialised.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHALFCustomerIdViewPR.superclass.Init.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHALFCustomerIdViewPR.prototype.ShowUI = function () {
     // ShowUI is called when the object is initially laid out.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHALFCustomerIdViewPR.superclass.ShowUI.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHALFCustomerIdViewPR.prototype.BindData = function (bRefresh) {
     // BindData is called each time the data set changes.
     // This is where you'll bind that data to user interface elements you might have created in ShowUI
     // Add code here that should happen before default processing
     SiebelAppFacade.VHALFCustomerIdViewPR.superclass.BindData.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHALFCustomerIdViewPR.prototype.BindEvents = function () {
     // BindEvents is where we add UI event processing.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHALFCustomerIdViewPR.superclass.BindEvents.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHALFCustomerIdViewPR.prototype.EndLife = function () {
     // EndLife is where we perform any required cleanup.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHALFCustomerIdViewPR.superclass.EndLife.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    return VHALFCustomerIdViewPR;
   }()
  );
  return "SiebelAppFacade.VHALFCustomerIdViewPR";
 })
}
