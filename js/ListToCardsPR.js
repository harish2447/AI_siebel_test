//Regenerate using:https://duncanford.github.io/prpm-code-generator/?prpm=PR&object=DesktopList&name=ListToCards&userprops=&comments=Yes&logging=No
if (typeof(SiebelAppFacade.ListToCardsPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.ListToCardsPR");
 define("siebel/custom/ListToCardsPR", ["siebel/jqgridrenderer"],
  function () {
   SiebelAppFacade.ListToCardsPR = (function () {

    function ListToCardsPR(pm) {
     SiebelAppFacade.ListToCardsPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(ListToCardsPR, SiebelAppFacade.JQGridRenderer);

    ListToCardsPR.prototype.Init = function () {
     // Init is called each time the object is initialised.
     // Add code here that should happen before default processing
     SiebelAppFacade.ListToCardsPR.superclass.Init.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    ListToCardsPR.prototype.ShowUI = function () {
     // ShowUI is called when the object is initially laid out.
     // Add code here that should happen before default processing
     SiebelAppFacade.ListToCardsPR.superclass.ShowUI.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    ListToCardsPR.prototype.BindData = function (bRefresh) {
     // BindData is called each time the data set changes.
     // This is where you'll bind that data to user interface elements you might have created in ShowUI
     // Add code here that should happen before default processing
	 var pm = this.GetPM();

      // Get the list applet recordset
      var rs = (pm.Get && pm.Get("GetRecordSet")) ? pm.Get("GetRecordSet")
               : (pm.ExecuteMethod ? pm.ExecuteMethod("GetRecordSet") : []) || [];
			   console.log(rs);

     SiebelAppFacade.ListToCardsPR.superclass.BindData.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    ListToCardsPR.prototype.BindEvents = function () {
     // BindEvents is where we add UI event processing.
     // Add code here that should happen before default processing
     SiebelAppFacade.ListToCardsPR.superclass.BindEvents.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    ListToCardsPR.prototype.EndLife = function () {
     // EndLife is where we perform any required cleanup.
     // Add code here that should happen before default processing
     SiebelAppFacade.ListToCardsPR.superclass.EndLife.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    return ListToCardsPR;
   }()
  );
  return "SiebelAppFacade.ListToCardsPR";
 })
}
