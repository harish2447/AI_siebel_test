if (typeof(SiebelAppFacade.FulfillmentCustAccntDetAppletPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.FulfillmentCustAccntDetAppletPR");
 define("siebel/custom/FulfillmentCustAccntDetAppletPR", ["siebel/phyrenderer"],
  function () {
   SiebelAppFacade.FulfillmentCustAccntDetAppletPR = (function () {

    function FulfillmentCustAccntDetAppletPR(pm) {
     SiebelAppFacade.FulfillmentCustAccntDetAppletPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(FulfillmentCustAccntDetAppletPR, SiebelAppFacade.PhysicalRenderer);

    FulfillmentCustAccntDetAppletPR.prototype.Init = function () {
     SiebelAppFacade.FulfillmentCustAccntDetAppletPR.superclass.Init.apply(this, arguments);
     //SiebelJS.Log(this.GetPM().Get("GetName")+": FulfillmentCustAccntDetAppletPR:      Init method reached.");
    }

    FulfillmentCustAccntDetAppletPR.prototype.ShowUI = function () {
     //SiebelJS.Log(this.GetPM().Get("GetName")+": FulfillmentCustAccntDetAppletPR:      ShowUI method reached.");
     SiebelAppFacade.FulfillmentCustAccntDetAppletPR.superclass.ShowUI.apply(this, arguments);
	 document.getElementById('customer').checked = true;
    }

    FulfillmentCustAccntDetAppletPR.prototype.BindData = function (bRefresh) {
     //SiebelJS.Log(this.GetPM().Get("GetName")+": FulfillmentCustAccntDetAppletPR:      BindData method reached.");
     SiebelAppFacade.FulfillmentCustAccntDetAppletPR.superclass.BindData.apply(this, arguments);
	 
		$("input[name='custseg']").on("click", function(){	
			var value = $( this ).val();
			
			switch( value ) {
				case 'business':
						$(".ssj-business-grp").removeClass( "ssj-display-none" );
						$("#selectedbuss").removeClass( "ssj-display-none" );
						$("#selectedcust").addClass( "ssj-display-none" );
					break;
				case 'customer':
						$("#selectedbuss").addClass( "ssj-display-none" );
						$(".ssj-business-grp").addClass( "ssj-display-none" );
						$("#selectedcust").removeClass( "ssj-display-none" );
					break;
			}
		});
    }

    FulfillmentCustAccntDetAppletPR.prototype.BindEvents = function () {
     //SiebelJS.Log(this.GetPM().Get("GetName")+": FulfillmentCustAccntDetAppletPR:      BindEvents method reached.");
     SiebelAppFacade.FulfillmentCustAccntDetAppletPR.superclass.BindEvents.apply(this, arguments);
    }

    FulfillmentCustAccntDetAppletPR.prototype.EndLife = function () {
     //SiebelJS.Log(this.GetPM().Get("GetName")+": FulfillmentCustAccntDetAppletPR:      EndLife method reached.");
     SiebelAppFacade.FulfillmentCustAccntDetAppletPR.superclass.EndLife.apply(this, arguments);
    }

    return FulfillmentCustAccntDetAppletPR;
   }()
  );
  return "SiebelAppFacade.FulfillmentCustAccntDetAppletPR";
 })
}