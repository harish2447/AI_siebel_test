
if (typeof(SiebelAppFacade.VHASSJCustomerQuoteOrderAppletPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.VHASSJCustomerQuoteOrderAppletPR");
 define("siebel/custom/VHASSJCustomerQuoteOrderAppletPR", ["siebel/jqgridrenderer"],
  function () {
   SiebelAppFacade.VHASSJCustomerQuoteOrderAppletPR = (function () {

    function VHASSJCustomerQuoteOrderAppletPR(pm) {
     SiebelAppFacade.VHASSJCustomerQuoteOrderAppletPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(VHASSJCustomerQuoteOrderAppletPR, SiebelAppFacade.JQGridRenderer);

    VHASSJCustomerQuoteOrderAppletPR.prototype.Init = function () {
     // Init is called each time the object is initialised.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHASSJCustomerQuoteOrderAppletPR.superclass.Init.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHASSJCustomerQuoteOrderAppletPR.prototype.ShowUI = function () {
     // ShowUI is called when the object is initially laid out.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHASSJCustomerQuoteOrderAppletPR.superclass.ShowUI.apply(this, arguments);
     // Add code here that should happen after default processing
	                     console.log('ShowUI'+this);

    }

    VHASSJCustomerQuoteOrderAppletPR.prototype.BindData = function (bRefresh) {
     // BindData is called each time the data set changes.
     // This is where you'll bind that data to user interface elements you might have created in ShowUI
     // Add code here that should happen before default processing
     SiebelAppFacade.VHASSJCustomerQuoteOrderAppletPR.superclass.BindData.apply(this, arguments);
     // Add code here that should happen after default processing
	 $('td[aria-roledescription="Attachment"] a').on('click',function(){

                    console.log('BindData'+this);
                })
    }

    VHASSJCustomerQuoteOrderAppletPR.prototype.BindEvents = function () {
     // BindEvents is where we add UI event processing.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHASSJCustomerQuoteOrderAppletPR.superclass.BindEvents.apply(this, arguments);
     // Add code here that should happen after default processing
	 
	 $('td[aria-roledescription="Attachment"] a').on('click',function(){

                    console.log('BindEvents'+this);
                })
    }

    VHASSJCustomerQuoteOrderAppletPR.prototype.EndLife = function () {
     // EndLife is where we perform any required cleanup.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHASSJCustomerQuoteOrderAppletPR.superclass.EndLife.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    return VHASSJCustomerQuoteOrderAppletPR;
   }()
  );
  return "SiebelAppFacade.VHASSJCustomerQuoteOrderAppletPR";
 })
}
