//Regenerate using:https://duncanford.github.io/prpm-code-generator/?prpm=PR&object=View&name=VHASSJSalesCalculatorSearchView&userprops=&comments=Yes&logging=No
if (typeof(SiebelAppFacade.VHASSJSalesCalculatorSearchViewPR) === "undefined") {

    SiebelJS.Namespace("SiebelAppFacade.VHASSJSalesCalculatorSearchViewPR");
    //define("siebel/custom/VHASSJSalesCalculatorSearchViewPR", ["siebel/viewpr"],
    define("siebel/custom/VHASSJSalesCalculatorSearchViewPR", ["siebel/viewpr","order!siebel/phyrenderer", "order!siebel/custom/VHAAppUtilities","siebel/custom/bootstrap.min"],
     function () {
      SiebelAppFacade.VHASSJSalesCalculatorSearchViewPR = (function () {
   
       function VHASSJSalesCalculatorSearchViewPR(pm) {
        SiebelAppFacade.VHASSJSalesCalculatorSearchViewPR.superclass.constructor.apply(this, arguments);
       }
   
       SiebelJS.Extend(VHASSJSalesCalculatorSearchViewPR, SiebelAppFacade.ViewPR);
   
       VHASSJSalesCalculatorSearchViewPR.prototype.Init = function () {
        // Init is called each time the object is initialised.
        // Add code here that should happen before default processing
        SiebelAppFacade.VHASSJSalesCalculatorSearchViewPR.superclass.Init.apply(this, arguments);
        // Add code here that should happen after default processing
       }
   
       VHASSJSalesCalculatorSearchViewPR.prototype.ShowUI = function () {
        // ShowUI is called when the object is initially laid out.
        // Add code here that should happen before default processing
        SiebelAppFacade.VHASSJSalesCalculatorSearchViewPR.superclass.ShowUI.apply(this, arguments);
        // Add code here that should happen after default processing
       }
   
       VHASSJSalesCalculatorSearchViewPR.prototype.BindData = function (bRefresh) {
        // BindData is called each time the data set changes.
        // This is where you'll bind that data to user interface elements you might have created in ShowUI
        // Add code here that should happen before default processing
        SiebelAppFacade.VHASSJSalesCalculatorSearchViewPR.superclass.BindData.apply(this, arguments);
        // Add code here that should happen after default processing
       }
   
       VHASSJSalesCalculatorSearchViewPR.prototype.BindEvents = function () {
        // BindEvents is where we add UI event processing.
        // Add code here that should happen before default processing
        SiebelAppFacade.VHASSJSalesCalculatorSearchViewPR.superclass.BindEvents.apply(this, arguments);
        // Add code here that should happen after default processing
       }
   
       VHASSJSalesCalculatorSearchViewPR.prototype.EndLife = function () {
        // EndLife is where we perform any required cleanup.
        // Add code here that should happen before default processing
        SiebelAppFacade.VHASSJSalesCalculatorSearchViewPR.superclass.EndLife.apply(this, arguments);
        // Add code here that should happen after default processing
       }
   
       return VHASSJSalesCalculatorSearchViewPR;
      }()
     );
     return "SiebelAppFacade.VHASSJSalesCalculatorSearchViewPR";
    })
   }
   