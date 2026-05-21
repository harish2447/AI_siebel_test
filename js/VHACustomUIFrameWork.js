(function(){var VFSPSCustomAlert=window.alert;window.alert=function(message){
	/*Kovid:Added changes to avoid SFJ TBUI errors as popup*/
		var sViewName=SiebelApp.S_App.GetActiveView().GetName();
        if(sViewName=="VF SSJ Customer ID Details – Postpay TBUI" || sViewName=="VF Capture Customer Details – Postpay - SSJ" || sViewName=="VF Connection Wizard View - Credit Check – TBUI - SSJ" || sViewName=="VHA Connection Wizard View - Billing Detail - TBUI - SSJ" || sViewName=="VF SSJ Connection Wizard View – Shopping Cart – TBUI" || sViewName=="VF SSJ Prepayments View-TBUI" || sViewName=="VHA SSJ Prepayment Processing View" || sViewName=="VHA Connection Wizard View - Exist Billing Detail - TBUI - SSJ"){
            const dialogBox = document.querySelector('.vha-ssj-dialogbox'); // Target container
            if (dialogBox) {
				dialogBox.style.display = 'block';
                dialogBox.innerHTML = `<div id="vha-errmsg-ln" class="vha-errmsg-ln" >${message}</div>`;
					}
        }
        else{ $("#VHAOpenModalAlert").remove();$("body").append(VHAAlertGetIDTemplate());
		$("#VHAOpenModalAlert #VHAAlertMessage").html("");
		$("#VHAOpenModalAlert #VHAAlertMessage").html(message);
		$("#VHAOpenModalAlert").removeClass("VHADisplayNone").addClass("VHADisplayBlock");
		$("#VHAOpenModalAlert").undelegate();
		$("#VHAOpenModalAlert").delegate(".VHADialogClose,.VHAAlertOKBtn","click",{},function(e){$("#VHAOpenModalAlert").removeClass("VHADisplayBlock").addClass("VHADisplayNone")});
		console.log(message)}};
		function VHAAlertGetIDTemplate(){return(' <div id = "VHAOpenModalAlert" class = "VHAmodalDialogAlert VHADisplayNone">  								 <div>  								 <span  title = "Close" class = "VHADialogClose" ></span>  								 <h2 class="VHAAlertHeader"> System Alert </h2>  								 <div id="VHAAlertMessageParent">								 <div id = "VHAAlertMessage"> 								 </div>  								 </div>  								 <div class="VHAAlertOKBtn">Close</div>								 </div>  								 </div> ')}})();