//Regenerate using:https://duncanford.github.io/prpm-code-generator/?prpm=PR&object=View&name=VHA_Device_Recommendations_View&userprops=&comments=Yes&logging=No
if (typeof(SiebelAppFacade.VHA_Device_Recommendations_ViewPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.VHA_Device_Recommendations_ViewPR");
 define("siebel/custom/VHA_Device_Recommendations_ViewPR", ["siebel/viewpr"],
  function () {
   SiebelAppFacade.VHA_Device_Recommendations_ViewPR = (function () {

    function VHA_Device_Recommendations_ViewPR(pm) {
     SiebelAppFacade.VHA_Device_Recommendations_ViewPR.superclass.constructor.apply(this, arguments);
    }

    SiebelJS.Extend(VHA_Device_Recommendations_ViewPR, SiebelAppFacade.ViewPR);
	const Plan_child_MSISDN_prop = "Proposition";
     //let ExMSISDNDetail;						
	 let EditCartJson;				   
    let NewServiceTotal = 0.00;
	let TotalDiscountNew=0.00;
	let TotalDiscountold=0.00;
	let ExServiceTotal=0.00;
	let TotalCart=0.00;
	let TotalDiscount=0.00; 
	 SiebelApp.S_App.NewSubtotal=0;
	 SiebelApp.S_App.Newtotal=0;
	 SiebelApp.S_App.NewtDiscount=0;
	 SiebelApp.S_App.grandTotal = 0;
	 SiebelApp.S_App.Existingdiscount=0;
	 SiebelApp.S_App.FinalSubtotal =0;		
	 SiebelApp.S_App.EquipmentLimitRemaining=0;
    VHA_Device_Recommendations_ViewPR.prototype.Init = function () {
     // Init is called each time the object is initialised.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHA_Device_Recommendations_ViewPR.superclass.Init.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHA_Device_Recommendations_ViewPR.prototype.ShowUI = function () {
     // ShowUI is called when the object is initially laid out.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHA_Device_Recommendations_ViewPR.superclass.ShowUI.apply(this, arguments);
	 
	 
	var suggestionsAppletId = $("#"+SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA Pega Suggestions And Insights Applet'].GetFullId()); 
	var personalisedAppletId = $("#"+SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA Personalized Recommendations Applet'].GetFullId());
	var customisedAppletId = $("#" + SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA Customized recommendations Applet'].GetFullId());
		suggestionsAppletId.find(".siebui-applet-title").text("Suggestions and insights");
		personalisedAppletId.find(".vha-ign-recom-header").text("Personalised recommendations")
		customisedAppletId.find(".siebui-applet-title").text("Customise recommendations");
     // Add code here that should happen after default processing
	 $(".vha-ign-UpdateCart").prop("disabled" , true);
	 $("#vha-ig-msp-offer-btn").prop("disabled", true);
	$(" .VHACartbottombtns .siebui-icon-viewoffer").prop("disabled",true);
	$(" .VHACartbottombtns .siebui-icon-gotoexpressfulfilment").prop("disabled",true);
	 // $(".vha-ign-UpdateCart").prop("disabled" , false);
	 
	 var sViewId = this.GetPM().Get("GetFullId");
	 var $recommView = $("#" +sViewId);
	 
	 $recommView.find(".siebui-applet").each(function(){
		 var $RecommApplet = $(this);
		 var $RecommAppletTitle = $RecommApplet.find(".siebui-applet-title");
		 if($RecommApplet.find(".chevronimg").length === 0){ 
			 $RecommApplet.prepend("<div class = 'chevronimg'><img src='images/custom/vha-scj-chevronimg_16_16.svg' id='chevronimg'></div>");
		 }
		 $RecommApplet.find(".chevronimg").off("click").on("click",function(){
			 var $content = $RecommApplet.find(".siebui-collapsible-applet-content");
			 $content.toggle();
			 $(this).text($content.is("visiable")?"images/custom/vha-ign-expaneded_24_24.svg":"images/custom/vha-ign-colapsed_24_24.svg")
		 });
	 });
	 

    }

    VHA_Device_Recommendations_ViewPR.prototype.BindData = function (bRefresh) {
     // BindData is called each time the data set changes.
     // This is where you'll bind that data to user interface elements you might have created in ShowUI
     // Add code here that should happen before default processing
     SiebelAppFacade.VHA_Device_Recommendations_ViewPR.superclass.BindData.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHA_Device_Recommendations_ViewPR.prototype.BindEvents = function () {
     // BindEvents is where we add UI event processing.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHA_Device_Recommendations_ViewPR.superclass.BindEvents.apply(this, arguments);
     // Add code here that should happen after default processing
	 function clearAllSelections(cartJSON, $root) {
  
  $root = $root || $(document);

  $root.find('input[type="radio"][value="Relevant"], ' + 'input[type="radio"][value="Not relevant"]').prop("checked", false).removeAttr("checked").trigger("change"); 

  $root.find('.other-select.selected').each(function () {
    $(this).removeClass('selected').text('Select').attr('aria-pressed', 'false').css({'background-color': '','opacity': ''});
  });
$root.find('.selected').not('.select-btn, .other-select, .other-NI').each(function () {
    $(this).removeClass('selected').attr('aria-pressed', 'false').css({'background-color': '','opacity': ''});
		$('.vha-ign-bundle-details .other-select ').prop('disabled', false);
	
$('.vha-ign-bundle-details .other-NI')
  .prop('disabled', false)
  .removeAttr('style')       
  .css('opacity', 1);
})

	 $root.find('.not-interested').not('.not-interested-btn, .other-NI').each(function () {
    $(this)
      .removeClass('not-interested') 
									
      .attr('aria-pressed', 'false')
      .css({ 'background-color': '', 'opacity': '' });
	   $('.vha-ign-bundle-details  .other-NI').prop('disabled', false).text('Not Interested').css({'background-color': '','opacity': ''});
		 $('.vha-ign-bundle-details .other-select ').prop('disabled', false).removeAttr('style')       
  .css('opacity', 1);
  })
  $root.find('.other-NI.not-interested').each(function () {
    $(this)
      .removeClass('not-interested')        
      .text('Not Interested')
      .attr('aria-pressed', 'false')
      .css({ 'background-color': '', 'opacity': '' });
  })
  $root.find('.other-NI.selected').each(function () {
    $(this)
      .removeClass('selected')
      .text('Not Interested')
      .attr('aria-pressed', 'false')
      .css({ 'background-color': '', 'opacity': '' });
  });
  $root.find('.select-btn.selected').each(function () {
    $(this) .removeClass('selected').text('Select').attr('aria-pressed', 'false').css('background-color', '');
  });

  $root.find('.not-interested-btn.selected').each(function () {
    $(this).removeClass('selected').text('Not Interested').attr('aria-pressed', 'false').css('background-color', '');
  });
  try {
    if (cartJSON && Array.isArray(cartJSON.bundles)) {
      cartJSON.bundles.forEach(function (bObj) {
        if (Array.isArray(bObj.Bundle)) {
          
          bObj.Bundle.length = 0;
        }
      });
    }
  } catch (ex) {
    console.error('Clear cart bundles failed:', ex);
  }
 
}

  setTimeout(function () {		
$('#vha-ign-Clrallbutton').on('click', function (e) {
  e.preventDefault();
  clearAllSelections(cartJSON, $(document));
	 $(".vha-ign-UpdateCart").prop("disabled",true);
	$("#vha-msg-ln").removeClass("vha-ign-forceHide").addClass("vha-ign-forceHide");
});
	   }, 100);
	  $('.ign-accordion-header').click(function() {
			   const Accrbodymain = $(this).next('.ign-accordion-body');
			   const Accrarrowmain = $(this).find('.arrow-icon');
   
			   Accrbodymain.slideToggle();
			   Accrarrowmain.toggleClass('rotate');
		   });	
		if(!$('#existingServContaier').is(':empty')){
		const Accrbody = $("#vha-ign-Existing-services");
		const Accrarrow = $("#vha-ign-Existing-services").prev().children('.arrow-icon');
		if(!Accrbody.is(":visible")){Accrarrow.click(); Accrarrow.click();} 
		}
		 $('.siebui-ctrl-btn.siebui-icon-gotoexpressfulfilment').click(function() {
			    var cartJsonString = JSON.stringify(cartJSON);
				var cartJsonObj = JSON.parse(cartJsonString);
				console.log(cartJsonObj.bundles[0]);
				cartJsonObj.bundles[0].MethodInvoked = "Express Fulfilment";
				var SiebelJSON=cartJsonObj.bundles[0];
				 var SiebelJSONString = JSON.stringify(SiebelJSON);
				var BS = SiebelApp.S_App.GetService("Workflow Process Manager");
				var Inputs = SiebelApp.S_App.NewPropertySet();
				Inputs.SetProperty("JSONString", SiebelJSONString);
				Inputs.SetProperty("ProcessName", "VHA Process Selected Rec Services WF");
				var Output = BS.InvokeMethod("RunProcess", Inputs);
				//SiebelApp.S_App.GotoView("VHA Pega Recommendations View", "VHA Recommendations Screen", OrderId);
			 
			 	SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("VHA Pega Order More Details").SetFieldValue("CartSubmittedForFulfilment", "true"); //added for 4582
                SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("VHA Pega Order More Details").WriteRecord();						
				var svcNav = SiebelApp.S_App.GetService("FINS Goto View Service");
				var psInNav = SiebelApp.S_App.NewPropertySet();
				var psOutNav = SiebelApp.S_App.NewPropertySet();
				 
				psInNav.SetProperty("ViewName", "VHA Pega Recommendations View");
				psInNav.SetProperty("AppletName", "VHA Pega Quote Order List Applet");
				psInNav.SetProperty("RowId", OrderId);
				 
				svcNav.InvokeMethod("GotoView", psInNav, psOutNav);
			 
		 });
		 $('.vha-ign-UpdateCart').click(function() {
			  // Start clean: remove any previous warning
  $('#vha-msg-ln').prev('.current-plan-warning-box').remove();
  // (optional) also remove any warnings anywhere:
  $('.current-plan-warning-box').remove();
    $('.VHA-ign-current-plan-alert-box').remove();
	//navya-08/01/2026-4492 start
// === HARD BUNDLE CONFLICT PREFLIGHT (runs before all other validations) ===
try {
  if (!SiebelApp.S_App.HardBundlePopupAcknowledged) {
    const okToProceed = preflightHardBundleConflictIfAny();
    if (!okToProceed) {
      // Block current click until user chooses Continue in the popup
      $(".vha-ign-UpdateCart").prop("disabled", false);
      $("#vha-ign-Clrallbutton").prop("disabled", false);
      return;
    }
  }
} catch (e) {
  console.error('Hard bundle preflight execution error:', e);
}
//navya-08-01-2026-4492 end 
 if (!validateFixedFWAServiceLimitFromSources(cartJSON, ExMSISDNDetail)) {
    $(".vha-ign-UpdateCart").prop("disabled", false);
    $("#vha-ign-Clrallbutton").prop("disabled", false);
    return; // stop execution
  }
  
if (!validateWearableLimitPerService(cartJSON, ExMSISDNDetail)) {
    $(".vha-ign-UpdateCart").prop("disabled", false);
    $("#vha-ign-Clrallbutton").prop("disabled", false);
    return; // stop execution
  }
			 
  if (!validateAccessoryLimitPerService(cartJSON, ExMSISDNDetail)) {
    $(".vha-ign-UpdateCart").prop("disabled", false);
    $("#vha-ign-Clrallbutton").prop("disabled", false);
    return; // stop execution
  }
	const cart = buildCart(cartJSON);
	cart.newService = mergeNewServicesById(cart.newService); //Shital-06/01/2026 new service merge issue
  if (!validateServiceLimit(cart)) {
    
    $(".vha-ign-UpdateCart").prop("disabled", false);
    $('#vha-ign-Clrallbutton').prop("disabled", false);
    return; // stop execution
  }
  
var allowed = validateCombinedEquipmentLimit(cartJSON, ExMSISDNDetail, {
    removeBannerOnSecondClick: true,
    bannerSelectorBefore: '#vha-msg-ln',
    latchKey: 'EquipLimitWarningAcknowledged'
  });

  if (!allowed) {
    // First click over limit -> stop current flow
    $(".vha-ign-UpdateCart").prop("disabled", false);
    $('#vha-ign-Clrallbutton').prop("disabled", false);
    return;
  }
			// After successfull Validation
			SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("VHA Pega Order More Details").SetFieldValue("OffersAddedToCart", "true"); //added for 4582
             SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("VHA Pega Order More Details").WriteRecord();
	 SiebelApp.S_App.NewSubtotal=0;
			 SiebelApp.S_App.Newtotal=0;
			 SiebelApp.S_App.NewtDiscount=0;							   
			TotalCart=0.00;
	        TotalDiscount=0.00;
			  $(".vha-ign-UpdateCart").prop("disabled" , true);
			   $('#vha-ign-Clrallbutton').prop("disabled",true);
			  $("#vha-ig-msp-offer-btn").prop("disabled", false);
			$(" .VHACartbottombtns .siebui-icon-viewoffer").prop("disabled",false);
			$(" .VHACartbottombtns .siebui-icon-gotoexpressfulfilment").prop("disabled",false);
			 $("#vha-msg-ln").removeClass("vha-ign-forceHide");
			 $('#vha-edit-close').off('click').on('click', function () {
								$('#vha-msg-ln').addClass("vha-ign-forceHide");
							});
			 var row1 = $(".vha-ign-recm-C1-row1 .siebui-collapsible-applet-content");
			 var row2 = $(".vha-ign-recm-C1-row2 .siebui-collapsible-applet-content");
			var row3=$(".vha-ign-recm-C1-row3 .vha-ign-recom-sec-header")
			 if(row3.is(":visible"))  $(".vha-ign-percollapseimg").click(); 
			  if(row1.is(":visible"))  $(".vha-ign-cover-percollapseimg").click();
			 if(row2.is(":visible"))  $(".siebui-btn-icon-collapsed").click();
			 			 
		
			 $('#CustRecomContent').attr('data-recom', 'triggered-other');
			  $('#CustRecomContent').removeClass('VHAIGNDisplayNone');
                        $('.CustRecomchevron').addClass('ContentClosed');
			 //$('#CustRecomContent').addClass('VHAIGNDisplayNone');
			 // $('.CustRecomchevron').removeClass('ContentClosed');
				$(".chevronimg").addClass("arrow_disabled");
			 $(".siebui-button-secondary").addClass("arrow_disabled");
			 
			  //CalTotal(cart);
					if(cart.newService.length > 0){
					   NewServiceCart(cart.newService);
						}
						if(cart.existingService.length > 0){
					   existingServiceCart(cart.existingService);
						}
					if(cart.existingService.length > 0){
					
						const Accrbody = $("#vha-ign-Existing-services");
						 const Accrarrow = $("#vha-ign-Existing-services").prev().children('.arrow-icon');
							if(!Accrbody.is(":visible")){Accrarrow.click();}
						   if(cart.newService.length > 0){
							   const Accrbody1 = $("#vha-ign-New-services");
							   const Accrarrow1 = $("#vha-ign-New-services").prev().children('.arrow-icon');
								if(!Accrbody1.is(":visible"))Accrarrow1.click();
						   }
					}else{
					
					     const Accrbodynew = $("#vha-ign-New-services");
						 const Accrarrownew = $("#vha-ign-New-services").find('.arrow-icon');
						 if(!Accrbodynew.is(":visible"))Accrarrownew.click();
					}
					TotalCart=NewServiceTotal+ExServiceTotal;
			      
			 TotalDiscount=TotalDiscountNew+TotalDiscountold;
			
			  
			  
			 var total =TotalCart-TotalDiscount;
			 total+=SiebelApp.S_App.grandTotal;
			 let Due_Today = SiebelApp.S_App.EquipmentLimitRemaining - total;	
			 Due_Today = Due_Today.toFixed(2);
			 TotalDiscount+= Math.abs(SiebelApp.S_App.Existingdiscount);
			 TotalCart+= SiebelApp.S_App.FinalSubtotal;
			 TotalDiscount=TotalDiscount.toFixed(2);
			 total=total.toFixed(2);
			 TotalCart=TotalCart.toFixed(2);
			// $("#vha-due-today").text("$"+Due_Today); //commented bcs CM-5998
			 $("#vha-subtotal-amount").text("$"+TotalCart);
			 $("#vha-rec-amount").text("-$"+TotalDiscount);
			 $("#vha-Total-bill").text("$"+total);
			
			 var totalWONew =TotalCart - NewServiceTotal;
			 var totalDisWONew =TotalDiscount - TotalDiscountNew;
			 var totalcartWONew =totalWONew - totalDisWONew;
			  SiebelApp.S_App.NewSubtotal=totalWONew.toFixed(2);
			 SiebelApp.S_App.Newtotal=totalcartWONew.toFixed(2);
			 SiebelApp.S_App.NewtDiscount=totalDisWONew.toFixed(2);
			  
			 
				//console.log(JSON.stringify(cart,null,2));
			 SiebelApp.S_App.sMSISDN = "NewService";
			 			 
try {
    SiebelApp.S_App.EquipLimitWarningAcknowledged = false;
    $('.VHA-ign-current-plan-alert-box').remove();
	
  } catch (e) {
    console.error('Latch reset failed:', e);
  }
   //navya-08-01-2026-4492 start
try {
  SiebelApp.S_App.HardBundlePopupAcknowledged = false;
} catch (e) {}
//navya-08-01-2026-4492 end
	   });	
		$("#vha-ign-existrecombutton").on('click', function(){
				$('.page2').addClass('displaynone');
				SiebelApp.S_App.GotoView("VHA Recommendations View");
				$('.page1').removeClass('displaynone');
				var ser = SiebelApp.S_App.GetService("Workflow Process Manager");
				var Inputs = SiebelApp.S_App.NewPropertySet();
		        var Outputs = SiebelApp.S_App.NewPropertySet();
				Inputs.SetProperty("ProcessName", "VHA Delete Get Rec API response");
				Inputs.SetProperty("InteractionId",InteractionId );
				Inputs.SetProperty("PegaInteractionId",InteractionId);
				// Inputs.SetProperty("OrderId", OrderId);
				Inputs.SetProperty("vOrderId", OrderId);
				Outputs = ser.InvokeMethod("RunProcess", Inputs);
				var Result = Outputs.GetChildByType("ResultSet");
				var IntentString = Result.GetProperty("vIntentString");
			
			console.log(IntentString);
			var tempCopyJson = JSON.stringify(copyJson);
			var tempJson = JSON.stringify(recomJson);
			console.log(tempJson);
			console.log(Outputs);
			const targetSelector = '#vha-ign-servicesid';
			setTimeout(function(){
				const targetDiv = $(targetSelector);
				const parentDiv = document.querySelector(".vha-ign-recm-C1-row2");
				console.log(parentDiv.innerHTML);
				if(targetDiv && parentDiv){
				if(targetDiv){
					targetDiv.remove();
				}
					recomJson = JSON.parse(tempJson)
					copyJson = JSON.parse(tempCopyJson);
					console.log(copyJson);
				if(parentDiv){
					parentDiv.insertAdjacentHTML('beforeend', IntentString); 
					console.log("IntentString successfully appended to target div.");
					try {					
    const allCancelContexts = copyJson.Contexts.filter(function(ctx) {
        return ctx && ctx.question === "Cancellation reason";
    });
    console.log("Found " + allCancelContexts.length + " cancellation contexts:", allCancelContexts);
    const allServiceSections = parentDiv.querySelectorAll('div.vha-ign-eachservicesection');
    console.log("Found " + allServiceSections.length + " HTML service sections");
    allServiceSections.forEach(function(sectionDiv, index) {
        const serviceSpan = sectionDiv.querySelector('span[id^="Ser"]');
		const checkbox = sectionDiv.querySelector('.vha-ign-eachservCheck');
	    const expImgParent = sectionDiv.querySelector('.vha-ign-expimg')?.parentElement;

		
if (serviceSpan && checkbox) {
        const contextId = serviceSpan.textContent.trim();
        const matchingContext = recomJson.Contexts.find(ctx => ctx.ContextID === contextId && ctx.ContextLevel === "Subscription");

        if (matchingContext) {
            const isActive = matchingContext.Status === "Active";
            checkbox.checked = isActive;

            // Update UI class based on status
            if (expImgParent) {
                if (isActive) {
                    expImgParent.classList.remove('primary-disabled');
                } else {
                    expImgParent.classList.add('primary-disabled');
                }
            }
        }
    }

        if (serviceSpan) {
            const extractedContextId = serviceSpan.textContent.trim();
 
            if (extractedContextId) {
                const matchingContext = allCancelContexts.find(function(ctx) {
					console.log(`Comparing HTML ID: "${extractedContextId}" with JSON ID:"${ctx.ContextID}"`);
                    return ctx.ContextID === extractedContextId;
                });
 
                if (matchingContext) {
                    const savedReasonValue = matchingContext.Value;
                    console.log(`Found matching JSON for section ${extractedContextId}`);
                    const cancelDropdown = sectionDiv.querySelector('.vha-ign-dropdown');
                    console.log("cancelDropdown value:"+cancelDropdown);
                    if (cancelDropdown && savedReasonValue) {
                        cancelDropdown.value = savedReasonValue;
                        console.log(`Successfully restored reason for ${extractedContextId} to: ${savedReasonValue}`);
                    } else if (!cancelDropdown) {
                        console.error(`Could not find dropdown for section ${extractedContextId}`);
                    }
                } else {
                    console.log(`No saved cancellation reason found in JSON for ${extractedContextId}`);
                }
            } else {
                console.error(`Could not extract contextId from span's text content. Span:`, serviceSpan);
            }
        } else {
            console.error(`Could not find service span (id^='Ser') in section ${index + 1}`);
        }
    });
 
} catch (e) {
    console.error('Error while restoring dropdown values:', e);
}
				}
				}
				else{
					if(!parentDiv){
						console.log("parentDiv not found.");
					}
					if(!targetDiv){
						console.log("target div not found.");
					}
				}
				
			}, 200);
		});
		$('#vha-ign-pausebutton').click(function() {
    // Remove any existing popup
    $('.vha-ign-popup-overlay').hide();
	if ($(".not-interested-btn").hasClass("selected") || $(".other-NI").hasClass("not-interested") ||  $('input[type="radio"][value="Relevant"]').is(':checked')||$('input[type="radio"][value="Not relevant"]').is(':checked')  ) {
 $('.vha-ign-popup-overlay').hide();
    // Append popup HTML dynamically
    $('body').append(`
        <div class="vha-ign-popup-overlay">
            <div class="vha-ign-popup-box">
                <div class="vha-ign-popup-header">
                    <span>Confirm exit</span>
                    <button class="vha-ign-close-btn">&times;</button>
                </div>
				<div id="VHAAlertMessageParent">								 
                <div class="vha-ign-popup-body">
                    <p>
                        By exiting, your selections will be saved and sent to Sage for future review.
                        To discard your selections, click Cancel, then use the Clear selection button before exiting.
                    </p>
                </div>
				</div>
                <div class="vha-ign-popup-footer">
                    <button class="vha-ign-cancel-btn">Cancel</button>
                    <button class="vha-ign-exit-btn">Exit &amp; save</button>
                </div>
            </div>
        </div>
    `);

    // Close popup on Cancel or X
    $('.vha-ign-cancel-btn, .vha-ign-close-btn').click(function() {
        $('.vha-ign-popup-overlay').remove();
    });

    // Handle Exit & Save button
    $('.vha-ign-exit-btn').click(function() {
        var cartJsonString = JSON.stringify(cartJSON);
				var cartJsonObj = JSON.parse(cartJsonString);
				console.log(cartJsonObj.bundles[0]);
				cartJsonObj.bundles[0].MethodInvoked = "Exit";
				var SiebelJSON=cartJsonObj.bundles[0];
				 var SiebelJSONString = JSON.stringify(SiebelJSON);
				var BS = SiebelApp.S_App.GetService("Workflow Process Manager");
				var Inputs = SiebelApp.S_App.NewPropertySet();
				Inputs.SetProperty("JSONString", SiebelJSONString);
				Inputs.SetProperty("ProcessName", "VHA Process Selected Rec Services WF");
				var Output = BS.InvokeMethod("RunProcess", Inputs);
				SiebelApp.S_App.GotoView("VHA Customer Dashboard View");
				 $('.vha-ign-popup-overlay').remove();
    });
	}
			else{
				var cartJsonString = JSON.stringify(cartJSON);
				var cartJsonObj = JSON.parse(cartJsonString);
				console.log(cartJsonObj.bundles[0]);
				cartJsonObj.bundles[0].MethodInvoked = "Exit";
				var SiebelJSON=cartJsonObj.bundles[0];
				 var SiebelJSONString = JSON.stringify(SiebelJSON);
				var BS = SiebelApp.S_App.GetService("Workflow Process Manager");
				var Inputs = SiebelApp.S_App.NewPropertySet();
				Inputs.SetProperty("JSONString", SiebelJSONString);
				Inputs.SetProperty("ProcessName", "VHA Process Selected Rec Services WF");
				var Output = BS.InvokeMethod("RunProcess", Inputs);
				SiebelApp.S_App.GotoView("VHA Customer Dashboard View");
				 $('.vha-ign-popup-overlay').remove();
			}
});

	}
	function getTotalServiceCount(cart) {
  const newCount = Array.isArray(cart?.newService) ? cart.newService.length : 0;

  let existingCount = 0;
  if (typeof ExMSISDNDetail !== "undefined" && Array.isArray(ExMSISDNDetail)) {
		
		 existingCount = ExMSISDNDetail.length ;
  }

  return newCount + existingCount;
}


function showAlertBox(message, iconTag) {
  return `
     <div class="VHA-ign-current-plan-alert-box">
      <span class="VHA-ign-alert-icon">${iconTag}</span>
      <span class="VHA-ign-alert-text">${message}</span>
    </div>
   `;
} 
function showWarningBox(message, iconTag) {
  return `
    <div class="VHA-ign-current-plan-warning-box">
      <span class="VHA-ign-warning-icon">${iconTag}</span>
      <span class="VHA-ign-warning-text">${message}</span>
    </div>
   `;
}
function validateServiceLimit(cart) {
  const total = getTotalServiceCount(cart);
  if (total > 10) {
	  const message = 'Adding more than 10 services into a quote is not allowed.';
	  const iconTag = $('<img src="images/custom/menu-icons/exclamationCircleIcon.svg">');

// Convert to HTML string
const iconHtml = iconTag.prop('outerHTML');
 $('.VHA-ign-current-plan-alert-box').remove();
   const warning = showAlertBox(message, iconHtml);
	  $("#vha-msg-ln").before(warning);
    return false;
  }
	$('.VHA-ign-current-plan-alert-box').remove();
   return true;
}
//equipment limit remaining Validation

function toAmount(val) {
  if (val === null || val === undefined) return 0;
  var s = String(val).replace(/,/g, '').trim();
  var n = parseFloat(s);
  return isNaN(n) ? 0 : n;
}

// Exclude items marked Not Interested (case-insensitive)
function isInterested(item) {
  if (!item || typeof item !== 'object') return false;
  var act = item.Action;
  act = (act == null) ? '' : ('' + act).trim().toLowerCase();
  // Extend the regex if you also need to exclude "Not Interested All"
  return !/^(not\s*interested)$/i.test(act);
}

// Normalize list shapes: {}, object with one child, or array → ALWAYS array
function normalizeToArray(listOrObj, childKey) {
  if (!listOrObj || typeof listOrObj !== 'object') return [];
  // If it's already an array
  if (Array.isArray(listOrObj)) return listOrObj;

  // If it’s an object that contains a child item/key (e.g., { AssetLineItemGPP: {...} })
  if (childKey && listOrObj[childKey]) {
    var child = listOrObj[childKey];
    return Array.isArray(child) ? child : [child];
  }

  var out = [];
											
								 
									   
  Object.keys(listOrObj).forEach(function (k) {
    var v = listOrObj[k];
    if (!v) return;
    if (Array.isArray(v)) out = out.concat(v);
    else if (typeof v === 'object') out.push(v);
  });
  return out;
}

function sumCartEquipmentOrigPrice(cartJSON) {
  var total = 0;

  if (!cartJSON || !Array.isArray(cartJSON.bundles)) return total;

  cartJSON.bundles.forEach(function (bundleWrapper) {
    var bundleArr = (bundleWrapper && Array.isArray(bundleWrapper.Bundle)) ? bundleWrapper.Bundle : [];

    bundleArr.forEach(function (bundleObj) {
      if (!bundleObj || typeof bundleObj !== 'object') return;

      // --- selection filter: Select, Mix, Select All ---
      var rawSel = bundleObj.BundleSelection;
      var sel = (rawSel != null) ? ('' + rawSel).trim().toLowerCase() : '';
      var isSelected = (sel === 'select' || sel === 'mix' || sel === 'select all');

      // --- category filter: HardBundle, SoftBundle, PickAndMix ---
      var rawCat = bundleObj.BundleCategory;
      // remove spaces to tolerate "Pick And Mix" → "pickandmix"
      var cat = (rawCat != null) ? ('' + rawCat).replace(/\s+/g, '').trim().toLowerCase() : '';
      var allowedCategories = new Set(['hardbundle', 'softbundle', 'pickandmix']);

      if (!(isSelected && allowedCategories.has(cat))) return;

      var services = Array.isArray(bundleObj.services) ? bundleObj.services : [];

      services.forEach(function (svc) {
        // Accessories
        (Array.isArray(svc.AccItem) ? svc.AccItem : []).forEach(function (acc) {
          if (isInterested(acc)) total += toAmount(acc.OrigPrice);
        });

        // Devices
        (Array.isArray(svc.DeviceItem) ? svc.DeviceItem : []).forEach(function (dev) {
          if (isInterested(dev)) total += toAmount(dev.OrigPrice);
        });

        // Wearables / Secondary Devices
        (Array.isArray(svc.SDItem) ? svc.SDItem : []).forEach(function (sd) {
          if (isInterested(sd)) total += toAmount(sd.OrigPrice);
        });

      });
    });
  });
  return total;
}

function sumExistingEquipmentRecurring(exMSISDNDetail) {
  var total = 0;

  if (!Array.isArray(exMSISDNDetail)) return total;

  exMSISDNDetail.forEach(function (svc) {
    if (!svc || typeof svc !== 'object') return;

    // GPP (device installment line items)
    normalizeToArray(svc.ListOfAssetLineItemGPP, 'AssetLineItemGPP').forEach(function (item) {
      var amt = toAmount(item && item.RecurringCharge);
      if (amt > 0) total += amt;
    });

    // APP Accessories
    normalizeToArray(svc.ListOfAssetLineItemAPPAcc, 'AssetLineItemAPPAcc').forEach(function (item) {
      var amt = toAmount(item && item.RecurringCharge);
      if (amt > 0) total += amt;
    });

    // APP Secondary Devices (wearables / SD)
    normalizeToArray(svc.ListOfAssetLineItemAPPSD, 'AssetLineItemAPPSD').forEach(function (item) {
      var amt = toAmount(item && item.RecurringCharge);
      if (amt > 0) total += amt;
    });

    // Fixed device details (if present)
    normalizeToArray(svc.ListOfFixedDeviceDetails, 'FixedDeviceDetails').forEach(function (item) {
      var amt = toAmount(item && item.RecurringCharge);
      if (amt > 0) total += amt;
    });

  });

  return total;
}

function computeCombinedEquipmentAmount(cartJSON, exMSISDNDetail) {
  var cartTotal = sumCartEquipmentOrigPrice(cartJSON);
  var existingTotal = sumExistingEquipmentRecurring(exMSISDNDetail);
  return {
    cartTotal: cartTotal,
    existingTotal: existingTotal,
    total: cartTotal + existingTotal
  };
}

function validateCombinedEquipmentLimit(cartJSON, exMSISDNDetail, opts) {
  var cfg = Object.assign({
    removeBannerOnSecondClick: true,
    bannerSelectorBefore: '#vha-msg-ln',
    latchKey: 'EquipLimitWarningAcknowledged'
  }, opts || {});

  // Ensure Siebel is available
  var sApp = (window.SiebelApp && SiebelApp.S_App) ? SiebelApp.S_App : null;
  if (!sApp) {
    console.error('SiebelApp.S_App not available; validation will not block.');
    return true; // fail-open
  }
  // Initialize latch
  if (typeof sApp[cfg.latchKey] === 'undefined') {
    sApp[cfg.latchKey] = false;
  }

  // Compute amounts
  var amounts = computeCombinedEquipmentAmount(cartJSON, exMSISDNDetail);
  var limitRemaining = toAmount(sApp.EquipmentLimitRemaining || 0);

  // Always start with a clean UI (remove any old warning banners)
 try { $('.VHA-ign-current-plan-warning-box').remove(); } catch (e) {}

  // --- CASE A: Within limit -> reset latch and proceed
  if (amounts.total <= limitRemaining) {
    sApp[cfg.latchKey] = false;  // clear latch when safe
    return true;
  }

  // --- CASE B: Over limit AND latch is already set -> second click proceeds
  if (sApp[cfg.latchKey] === true) {
    if (cfg.removeBannerOnSecondClick) {
      try { $('.VHA-ign-current-plan-warning-box').remove(); } catch (e) {}
    }
    return true;
  }

  // --- CASE C: First time over limit -> show banner & STOP
  var overBy = amounts.total - limitRemaining;
  var fmt = new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  var message =
    'The Total Contract Amount ' + fmt.format(amounts.total) +
    ' exceeds the equipment limit ' + fmt.format(limitRemaining) +
    ' by ' + fmt.format(overBy) +
    '. Kindly add device/accessory plan within the approved limit or check for the prepayment option if available. ';

  // Use your existing showWarningBox(message, iconHtml) if available
  var iconHtml;
  try {
    iconHtml = $('<img src="images/custom/vha-scj-warningIcon_10_10.svg">').prop('outerHTML');
  } catch (e) {
    iconHtml = '<img src="images/custom/vha-scj-warningIcon_10_10.svg">';
  }
  var warningHtml=showWarningBox(message, iconHtml);
  

  try { $(cfg.bannerSelectorBefore).before(warningHtml); } catch (e) {}

  // Set latch so next click proceeds
  sApp[cfg.latchKey] = true;

  // Block current click
  return false;
}



//fixed service Validation


// --- grouping helpers ---
function getCartServiceGroupKey(service) {
  const raw = (service?.MSISDN ?? "").trim();
  const isDummyOrNew = raw === "" || /^dummy$/i.test(raw) || /^new service$/i.test(raw);
  return isDummyOrNew ? `ID:${service?.Id ?? "(unknown)"}` : `MSISDN:${raw}`;
}
function getExistingGroupKey(rec) {
  const raw = (rec?.MSISDN ?? "").trim();
  return raw ? `MSISDN:${raw}` : "MSISDN:(unknown)";
}

function countFixedFWASelectedServices(cartJSON, exMSISDNDetail) {
  const QUAL_PLAN_CATS = [
    "NBN",
    "NBN ONLY",
    "FWA",
    "FIXED WIRELESS",
    "VISION",
    "FIXED",
    "OPTICOMM"
  ];
  const QUAL_DEVICE_CAT      = "MODEM";
  const SELECTED_STATES      = ["SELECT", "MIX", "SELECT ALL"];
  const ALLOWED_BUNDLE_CATS  = ["HARDBUNDLE", "SOFTBUNDLE", "PICKANDMIX"];
  const NOT_INTERESTED       = "NOT INTERESTED";

  const toArray  = (x) => Array.isArray(x) ? x : (x ? [x] : []);
  const norm     = (s) => String(s || "").trim().toUpperCase();
  const isActive = (row) => norm(row?.Action) !== NOT_INTERESTED;

  // --- CART: collect DISTINCT fixed groups by PLAN CATEGORY only ---
  const cartGroups = new Set();

  const bundleRoots = (() => {
    if (Array.isArray(cartJSON?.bundles)) {
      return cartJSON.bundles.flatMap(b => toArray(b.Bundle));
    }
    if (cartJSON?.services && cartJSON?.BundleCategory) {
      return [cartJSON]; // top-level bundle shape
    }
    return [];
  })();

  bundleRoots.forEach((bundleObj) => {
    const isAllowedCategory = ALLOWED_BUNDLE_CATS.includes(norm(bundleObj.BundleCategory));
    const isSelectedState   = SELECTED_STATES.includes(norm(bundleObj.BundleSelection));
    if (!isAllowedCategory || !isSelectedState) return;

    toArray(bundleObj.services).forEach((service) => {
      const planActive = toArray(service.PlanItem).filter(isActive);
	  const deviceActive = toArray(service.DeviceItem).filter(isActive);
      const qualifiesByPlan = planActive.some(p => QUAL_PLAN_CATS.includes(norm(p.Category)));
	const planMissingOrNoCategory = 
		planActive.length === 0 || !planActive.some(p => !!p.Category);

    const qualifiesByDeviceFallback =
        planMissingOrNoCategory &&
        deviceActive.some(d => norm(d.Category) === QUAL_DEVICE_CAT);


      if (qualifiesByPlan || qualifiesByDeviceFallback) {
        cartGroups.add(getCartServiceGroupKey(service));
      }
    });
  });

  // --- EXISTING: collect DISTINCT fixed groups by SiebelProdType ---
  const existingGroups = new Set();
  const existingArr =
    Array.isArray(exMSISDNDetail) ? exMSISDNDetail
    : (Array.isArray(window?.ExMSISDNDetail) ? window.ExMSISDNDetail : []);

  existingArr.forEach((rec) => {
    if (QUAL_PLAN_CATS.includes(norm(rec?.SiebelProdType))) {
      existingGroups.add(getExistingGroupKey(rec));
    }
  });

  // DISTINCT groups across cart + existing
  const distinctGroups = new Set([...cartGroups, ...existingGroups]);

  // For backward compatibility: fromCart = cart distinct count; fromExisting = existing distinct count; total = distinct combined count.
  return {
    fromCart: cartGroups.size,
    fromExisting: existingGroups.size,
    total: distinctGroups.size
  };
}

/**
 * Show message only (no listing) if >1 DISTINCT fixed group (MSISDN/ID) present.
 */
function validateFixedFWAServiceLimitFromSources(cartJSON, exMSISDNDetail) {
  try {
    const { total } = countFixedFWASelectedServices(cartJSON, exMSISDNDetail);

    if (total > 1) {
      const message = "Adding/Updating more than 1 fixed and FWA services into a quote is not allowed.";
        const iconTag = $('<img src="images/custom/menu-icons/exclamationCircleIcon.svg">');
      const iconHtml = iconTag.prop('outerHTML');

      $('.VHA-ign-current-plan-alert-box').remove();
      const makeBox = (typeof showAlertBox === "function") ? showAlertBox : showWarningBox;
      const warning = makeBox(message, iconHtml);
      $("#vha-msg-ln").before(warning);

      return false; // BLOCK flow
    }

    $('.VHA-ign-current-plan-alert-box').remove();
    return true;
  } catch (e) {
    console.error("Fixed/FWA source validation error:", e);
    return true; // fail-safe
  }
}

//wearables validation
function validateWearableLimitPerService(cartJSON, exMSISDNDetail) {
  // --- Config & helpers ---
  const LIMIT = 5;
  const SELECTED_STATES = ["SELECT", "MIX", "SELECT ALL"];
  const ALLOWED_BUNDLE_CATS = ["HARDBUNDLE", "SOFTBUNDLE", "PICKANDMIX"];
  const norm = (s) => String(s ?? "").trim().toUpperCase();
  const toArray = (x) => Array.isArray(x) ? x : (x ? [x] : []);
  const isNewService = (svc) => {
    const raw = String(svc?.MSISDN ?? "").trim();
    return raw === "" || /^dummy$/i.test(raw) || /^new service$/i.test(raw);
  };

  // Reuse your existing filter for "Not Interested"
  // (defined earlier in the file)
  const interested = (item) => isInterested(item) && !!item?.Name;

  // Normalize existing details
  const existingArr = Array.isArray(exMSISDNDetail)
    ? exMSISDNDetail
    : (exMSISDNDetail ? [exMSISDNDetail] : []);

  // Build map: MSISDN -> [AssetLineItemAPPSD names]
  const existingAPPSDByMsisdn = {};
  existingArr.forEach(rec => {
    const key = String(rec?.MSISDN ?? "").trim();
    if (!key) return;
    const aps = normalizeToArray(rec?.ListOfAssetLineItemAPPSD, 'AssetLineItemAPPSD');
    const names = aps.map(it => String(it?.Name ?? "").trim()).filter(n => n.length > 0);
    if (!existingAPPSDByMsisdn[key]) existingAPPSDByMsisdn[key] = [];
    existingAPPSDByMsisdn[key] = existingAPPSDByMsisdn[key].concat(names);
  });

  // Collect SDItem per service from cart (respect selection & bundle filters)
  const cartBundles = (() => {
    if (Array.isArray(cartJSON?.bundles)) {
      // shape: { bundles: [{ Bundle: [...] }, ...] }
      return cartJSON.bundles.flatMap(bw => toArray(bw?.Bundle));
    }
    // fallback: top-level bundle shape (your sample)
    if (cartJSON?.services && cartJSON?.BundleCategory) return [cartJSON];
    return [];
  })();

  const cartSDByServiceKey = {}; // key -> {label, names[], isExisting}
  cartBundles.forEach(bundle => {
    const isAllowedCategory = ALLOWED_BUNDLE_CATS.includes(norm(bundle?.BundleCategory));
    const isSelectedState = SELECTED_STATES.includes(norm(bundle?.BundleSelection));
    if (!(isAllowedCategory && isSelectedState)) return;

    toArray(bundle?.services).forEach(service => {
      const sdNames = toArray(service?.SDItem).filter(interested)
        .map(sd => String(sd?.Name ?? "").trim())
        .filter(n => n.length > 0);

      if (sdNames.length === 0) return;

      const isExisting = !isNewService(service);
      const key = isExisting ? String(service?.MSISDN ?? "").trim()
                             : String(service?.Id ?? "").trim();
      if (!key) return;

      if (!cartSDByServiceKey[key]) {
        cartSDByServiceKey[key] = {
          label: isExisting ? `MSISDN: ${key}` : `New Service (Id: ${key})`,
          names: [],
          isExisting: isExisting
        };
      }
      cartSDByServiceKey[key].names = cartSDByServiceKey[key].names.concat(sdNames);
    });
  });

  // Evaluate per-service totals and collect violations
  const violations = []; // [{ label, items[], cartCount, exCount, total }]
  Object.keys(cartSDByServiceKey).forEach(key => {
    const cartNames = cartSDByServiceKey[key].names;
    const isExisting = cartSDByServiceKey[key].isExisting;
    const label = cartSDByServiceKey[key].label;

    // Existing services add APPSD from matching MSISDN; new services add none
    const exNames = (isExisting ? (existingAPPSDByMsisdn[key] || []) : []);

    const cartCount = cartNames.length;
    const exCount   = exNames.length;
    const total     = cartCount + exCount;

    if (total > LIMIT) {
      const allNames = cartNames.concat(exNames);
      violations.push({ label, items: allNames, cartCount, exCount, total });
    }
  });

  // UI: show banner & block if any violation
  try { $('.VHA-ign-current-plan-alert-box').remove(); } catch (e) { /*noop*/ }

  if (violations.length > 0) {
    // Exact message as requested + list of offending services with item names
    const baseMsg = 'Adding these items to cart will exceed the allowable number of payment plans for this billing account.';
    const detailsHtml = violations.map(v => {
      const listHtml = v.items.map(n => `<li class ="vha-hardbundle-line">${n}</li>`).join('');
      const counts   = `Selected: ${v.total} (cart: ${v.cartCount}, existing: ${v.exCount})`;
      return `
        
          <ul class="vha-hardbundle-list">${listHtml}</ul>
        
      `;
    }).join('');

    // Icon consistent with other alerts
    let iconHtml;
    try {
      const iconTag = $('<img src="images/custom/menu-icons/exclamationCircleIcon.svg">');
      iconHtml = iconTag.prop('outerHTML');
    } catch (e) {
      iconHtml = '<img src="images/custom/menu-icons/exclamationCircleIcon.svg">';
    }

    const finalMsg = `${baseMsg}<br>${detailsHtml}`;
    const warningHtml = showWarningBox(finalMsg, iconHtml);
    $('#vha-msg-ln').before(warningHtml);

    // Hard block: return false; (button re-enable handled in caller)
    return false;
  }

  // No violations → allow flow
  return true;
}

//validation accessory
function validateAccessoryLimitPerService(cartJSON, exMSISDNDetail) {
  // --- Config & helpers ---
  const LIMIT = 10;
  const SELECTED_STATES = ["SELECT", "MIX", "SELECT ALL"];
  const ALLOWED_BUNDLE_CATS = ["HARDBUNDLE", "SOFTBUNDLE", "PICKANDMIX"];
  const norm = (s) => String(s ?? "").trim().toUpperCase();
  const toArray = (x) => Array.isArray(x) ? x : (x ? [x] : []);
  const isNewService = (svc) => {
    const raw = String(svc?.MSISDN ?? "").trim();
    return raw === "" || /^dummy$/i.test(raw) || /^new service$/i.test(raw);
  };

  // Use your existing "Not Interested" filter for consistency
  // (isInterested is already defined earlier)
  const interested = (item) => isInterested(item) && !!item?.Name;

  // Normalize existing details and build map: MSISDN -> [APPAcc names]
  const existingArr = Array.isArray(exMSISDNDetail)
    ? exMSISDNDetail
    : (exMSISDNDetail ? [exMSISDNDetail] : []);

  const existingAPPAccByMsisdn = {};
  existingArr.forEach(rec => {
    const key = String(rec?.MSISDN ?? "").trim();
    if (!key) return;
    const appacc = normalizeToArray(rec?.ListOfAssetLineItemAPPAcc, 'AssetLineItemAPPAcc');
    const names = appacc
      .map(it => String(it?.Name ?? "").trim())
      .filter(n => n.length > 0);
    if (!existingAPPAccByMsisdn[key]) existingAPPAccByMsisdn[key] = [];
    existingAPPAccByMsisdn[key] = existingAPPAccByMsisdn[key].concat(names);
  });

  // Collect AccItem per service from cart (respect selection & bundle filters)
  const cartBundles = (() => {
    if (Array.isArray(cartJSON?.bundles)) {
      // shape: { bundles: [{ Bundle: [...] }, ...] }
      return cartJSON.bundles.flatMap(bw => toArray(bw?.Bundle));
    }
    // fallback: top-level bundle shape (sample cartJSON you provided)
    if (cartJSON?.services && cartJSON?.BundleCategory) return [cartJSON];
    return [];
  })();

  const cartAccByServiceKey = {}; // key -> { label, names[], isExisting }
  cartBundles.forEach(bundle => {
    const isAllowedCategory = ALLOWED_BUNDLE_CATS.includes(norm(bundle?.BundleCategory));
    const isSelectedState = SELECTED_STATES.includes(norm(bundle?.BundleSelection));
    if (!(isAllowedCategory && isSelectedState)) return;

    toArray(bundle?.services).forEach(service => {
      const accNames = toArray(service?.AccItem).filter(interested)
        .map(acc => String(acc?.Name ?? "").trim())
        .filter(n => n.length > 0);

      if (accNames.length === 0) return;

      const isExisting = !isNewService(service);
      const key = isExisting ? String(service?.MSISDN ?? "").trim()
                             : String(service?.Id ?? "").trim();
      if (!key) return;

      if (!cartAccByServiceKey[key]) {
        cartAccByServiceKey[key] = {
          label: isExisting ? `MSISDN: ${key}` : `New Service (Id: ${key})`,
          names: [],
          isExisting: isExisting
        };
      }
      cartAccByServiceKey[key].names = cartAccByServiceKey[key].names.concat(accNames);
    });
  });

  // Evaluate per-service totals and collect violations
  const violations = []; // [{ label, items[], cartCount, exCount, total }]
  Object.keys(cartAccByServiceKey).forEach(key => {
    const cartNames = cartAccByServiceKey[key].names;
    const isExisting = cartAccByServiceKey[key].isExisting;
    const label = cartAccByServiceKey[key].label;

    // Existing services add APPAcc from matching MSISDN; new services add none
    const exNames = (isExisting ? (existingAPPAccByMsisdn[key] || []) : []);

    const cartCount = cartNames.length;
    const exCount   = exNames.length;
    const total     = cartCount + exCount;

    if (total > LIMIT) {
      const allNames = cartNames.concat(exNames);
      violations.push({ label, items: allNames, cartCount, exCount, total });
    }
  });

  // UI: show banner & block if any violation
  try { $('.VHA-ign-current-plan-alert-box').remove(); } catch (e) { /*noop*/ }

  if (violations.length > 0) {
    // Requested message + list similar to wearables
    const baseMsg = 'Adding these items to cart will exceed the allowable number of payment plans for this billing account.';
    const detailsHtml = violations.map(v => {
      const listHtml = v.items.map(n => `<li class="vha-hardbundle-line">${n}</li>`).join('');
      const counts   = `Selected: ${v.total} (cart: ${v.cartCount}, existing: ${v.exCount})`;
      return `
        <ul class="vha-hardbundle-list">${listHtml}</ul>
      `;
    }).join('');

    // Icon consistent with other alerts
    let iconHtml;
    try {
      const iconTag = $('<img src="images/custom/menu-icons/exclamationCircleIcon.svg">');
      iconHtml = iconTag.prop('outerHTML');
    } catch (e) {
      iconHtml = '<img src="images/custom/menu-icons/exclamationCircleIcon.svg">';
    }

    const finalMsg = `${baseMsg}<br>${detailsHtml}`;
    const warningHtml = showAlertBox(finalMsg, iconHtml);
    $('#vha-msg-ln').before(warningHtml);

    // Hard block
    return false;
  }

  return true;
}
//hardbundle pop up Navya-08-01-2026-4492

function preflightHardBundleConflictIfAny() {
  try {
    const svcKey = getCurrentEditedServiceKey();
    if (!svcKey) return true;

    const hasHardBundleBanner = $(".vha-hardbundle-warning").length > 0;
    const hasHardBundleInJSON = !!getHardBundleForService(svcKey);
    if (!hasHardBundleBanner && !hasHardBundleInJSON) return true;

    // === REALTIME STATE CHECK (exactly at click moment) ===
    const conflictNow = hasRealtimePreselectedConflicts(svcKey);
    if (!conflictNow) return true;

    showHardBundleChangePopup({
      onContinue: function () {
        try {
          removeHardBundleFromCart(); 
		 $('.cart-items-container .upgrade-box').remove();
          SiebelApp.S_App.HardBundlePopupAcknowledged = true; // latch for THIS click
          $('.vha-ign-popup-overlay').remove();               // close popup
          setTimeout(function () { $('.vha-ign-UpdateCart').trigger('click'); }, 0); // resume flow
        } catch (e) { console.error('Continue flow failed:', e); }
      },
      onClose: function () {
        // Per your latest instruction: only close; DO NOT disable Update Cart
        $('.vha-ign-popup-overlay').remove();
      }
    });
    return false; // block current click while modal is open
  } catch (e) {
    console.error('preflightHardBundleConflictIfAny error:', e);
    return true; // fail-open
  }
}

/** Resolve current service key from Siebel flags in this view */
function getCurrentEditedServiceKey() {
  try {
    if (SiebelApp.S_App?.sMSISDN === 'NewService' && SiebelApp.S_App?.sServiceId) {
      return SiebelApp.S_App.sServiceId; // QLI-####
    }
    return SiebelApp.S_App?.sMSISDN || '';
  } catch (e) {
    return '';
  }
}

/** Detect if any preselected tile has been changed for this service (uses global store from AppletPR) */
function hasPreselectedTileChangesForService(svcKey) {
  try {
    const store = window.PickMixChangeState;
    const entry = store?.bySvc?.[svcKey];
    return !!(entry && entry.changed && Array.isArray(entry.changes) && entry.changes.length > 0);
  } catch (e) {
    return false;
  }
}

/** Return the HardBundle object if the currently edited service is inside it; else null */
function getHardBundleForService(svcKey) {
  try {
    const bundles = (cartJSON?.bundles?.[0]?.Bundle) || [];
    const hard = bundles.find(b => b && b.BundleCategory === 'HardBundle');
    if (!hard) return null;

    const isNew = String(svcKey).startsWith('QLI-');
    const services = Array.isArray(hard.services) ? hard.services : [];
    const matchSvc = services.find(s => isNew ? (String(s?.Id || '') === String(svcKey))
                                              : (String(s?.MSISDN || '') === String(svcKey)));
    return matchSvc ? hard : null;
  } catch (e) {
    return null;
  }
}

// --- Global baseline cache (optional) ---
window.HardBundleBaseline = window.HardBundleBaseline || { bySvc: {} };

/** Build the baseline (hard-bundle items) for the currently edited service. */
function buildHardBundleBaselineForService(svcKey) {
  const out = [];
  try {
    const bundles = (cartJSON?.bundles?.[0]?.Bundle) || [];
    const hard = bundles.find(b => b && b.BundleCategory === 'HardBundle');
    if (!hard || !Array.isArray(hard.services)) return out;

    const isNew = String(svcKey || '').startsWith('QLI-');
    const svc = hard.services.find(s => isNew
      ? (String(s?.Id || '') === String(svcKey || ''))
      : (String(s?.MSISDN || '') === String(svcKey || '')));
    if (!svc) return out;

    [['PlanItem','Plan'], ['DeviceItem','Device'], ['SDItem','Secondary'], ['AccItem','Accessory']].forEach(([key]) => {
      const arr = Array.isArray(svc[key]) ? svc[key] : [];
      arr.forEach(it => {
        out.push({
          type: key,
          bundleName: String(it?.ItmBundleName || '').trim(),
          samProdId: String(it?.SAMProductID || '').trim(),
          itemCode: String(it?.Item_Code || '').trim(), // empty for plans
          label: String(it?.Name || it?.Label || '').trim()
        });
      });
    });
  } catch (e) {
    console.error('buildHardBundleBaselineForService error:', e);
  }
  return out;
}


window.snapshotBaselineOnEditStart = window.snapshotBaselineOnEditStart || function(svcKey){
  try {
    // Minimal inline baseline build so callers don’t crash (optional).
    window.HardBundleBaseline = window.HardBundleBaseline || { bySvc: {} };
    if (!window.HardBundleBaseline.bySvc[svcKey]) {
      window.HardBundleBaseline.bySvc[svcKey] = []; // lightweight placeholder
    }
  } catch(e) { /* noop */ }
}


/**
 * Return true if ANY preselected hard-bundle item (for this svcKey) is currently:
 *  - deselected OR
 *  - Not Interested OR
 *  - selected but (SAMProductID or Item_Code) differs from baseline.
 * Else return false.
 */
function hasRealtimePreselectedConflicts(svcKey) {
  try {
    const baseline = (window.HardBundleBaseline.bySvc[svcKey] && window.HardBundleBaseline.bySvc[svcKey].length)
      ? window.HardBundleBaseline.bySvc[svcKey]
      : buildHardBundleBaselineForService(svcKey);

    if (!baseline || baseline.length === 0) return false;

    const $tiles = $(`.vha-ign-Tilecontainer .tile[data-preselected="true"][data-svc-key="${svcKey}"]`);
    if ($tiles.length === 0) return false;

    function tKey(el) {
      const $t = $(el);
      const bundleName = String($t.attr('data-src-bundle') || '').trim();
      const samProdId  = String($t.attr('data-samprod-id') || '').trim();
      const itemCode   = String($t.attr('data-product-id') || '').trim(); // empty for plans
      const isPlan     = $t.hasClass('plan-tile');
      return isPlan
        ? `PLAN|${bundleName}|${samProdId}`                 // Plan: BundleName + SAMProductID
        : `ITEM|${bundleName}|${samProdId}|${itemCode}`;    // Device/etc: BundleName + SAMProductID + Item_Code
    }

    const tileMap = new Map();
    $tiles.each((_, el) => tileMap.set(tKey(el), el));

    for (const base of baseline) {
      const isPlan = (base.type === 'PlanItem');
      const key = isPlan
        ? `PLAN|${base.bundleName}|${base.samProdId}`
        : `ITEM|${base.bundleName}|${base.samProdId}|${base.itemCode}`;

      const el = tileMap.get(key);
      if (!el) continue; // tile not present on screen -> skip

      const $el = $(el);
      const $selectBtn = $el.find('.select-btn');
      const $niBtn     = $el.find('.not-interested-btn');

      const isNI       = $niBtn.hasClass('selected');
      const isSelected = $selectBtn.hasClass('selected');

      if (isNI) return true;       // Not Interested
      if (!isSelected) return true; // Deselected

      if (!isPlan) {
        const curSam  = String($el.attr('data-samprod-id') || '').trim();
        const curSKU  = String($el.attr('data-product-id') || '').trim();
        const okSam   = (curSam === String(base.samProdId || '').trim());
        const okSKU   = (curSKU === String(base.itemCode || '').trim());
        if (!(okSam && okSKU)) return true; // selected but different SKU/SAM -> conflict
      } else {
        const curSam = String($el.attr('data-samprod-id') || '').trim();
        if (curSam !== String(base.samProdId || '').trim()) return true;
      }
    }
    return false;
  } catch (e) {
    console.error('hasRealtimePreselectedConflicts error:', e);
    return false; // fail-safe: do not block
  }
}
function removeHardBundleFromCart() {
  try {
    const wrapper = cartJSON?.bundles?.[0];
    const allBundles = Array.isArray(wrapper?.Bundle) ? wrapper.Bundle : [];
    if (!allBundles.length) return;

    // --- Capture affected services BEFORE we remove the HardBundle ---
    const affectedMsisdns = [];
    const affectedNewIds  = [];

    allBundles
      .filter(b => String(b?.BundleCategory || '') === 'HardBundle')
      .forEach(hard => {
        const services = Array.isArray(hard?.services) ? hard.services : [];
        services.forEach(svc => {
          const msisdn = String(svc?.MSISDN || '').trim();
          if (msisdn && msisdn !== 'New Service' && msisdn !== 'Dummy') {
            affectedMsisdns.push(msisdn);
          } else {
            const id = String(svc?.Id || '').trim();
            if (id) affectedNewIds.push(id);
          }
        });
      });

    // --- Remove all HardBundle objects from JSON ---
    wrapper.Bundle = allBundles.filter(b => String(b?.BundleCategory || '') !== 'HardBundle');

    // If bundle list is empty, cleanup & disable express buttons
    if (!wrapper.Bundle.length) {
      delete wrapper.Bundle;
      $("#vha-ig-msp-offer-btn").prop("disabled", true);
      $(".VHACartbottombtns .siebui-icon-viewoffer").prop("disabled", true);
      $(".VHACartbottombtns .siebui-icon-gotoexpressfulfilment").prop("disabled", true);
    }

    // --- Purge all HardBundle visual artifacts for EVERY impacted service ---
    // Existing MSISDN cards: remove upgrade boxes and reset status labels
    affectedMsisdns.forEach(msisdn => {
      const $card = $(`#MSISDN-${msisdn}`);
      if ($card.length) {
        $card.find('.upgrade-box').remove();                // remove appended HardBundle upgrade UI
        $card.find('.MSISDNStatus').each(function () {      // reset status text
          const $st = $(this);
          $st.removeClass('sGreen SOrange').addClass('sGray').text('Unchanged');
          $st.find('img').addClass('vha-ign-forceHide');
        });
      }
    });

    // New Service cards: fully clear the cart containers that were created for HardBundle
    affectedNewIds.forEach(id => {
      $(`#New-Service-${id}`).remove(); // remove the entire New Service container
    });
    // Also clear any residual New Service containers if needed
    $(".vha-ign-New-services > .cart-container").each(function(){
      const $c = $(this);
      const bid = String($c.attr('id') || '');
      if (!bid || bid.indexOf('New-Service-') === 0) {
        $c.remove();
      }
    });
	
// --- Clear "Selected" state from hard-bundle tiles in the UI ---
try {
  // 1) For each affected EXISTING MSISDN, find the corresponding tile(s) and unselect
  affectedMsisdns.forEach(function(msisdn) {
    // Find tiles that show this MSISDN
    const $tilesForMsisdn = $('.vha-ign-tile .vha-ign-msisdn-group .vha-ign-msisdn')
      .filter(function () { return String($(this).text() || '').trim() === String(msisdn).trim(); })
      .closest('.vha-ign-tile');

    $tilesForMsisdn.each(function () {
      const $tile = $(this);
      const $selectBtn = $tile.find('.vha-ign-action-section .other-select');
      // Remove selected class and inline style (so CSS default applies)
      $selectBtn.removeClass('selected').text('Select').css('background-color', '');
    });
  });

  // 2) If any NEW SERVICE tiles exist for the removed bundle, unselect them too
  const $newServiceTiles = $('.vha-ign-tile .vha-ign-msisdn-group .vha-ign-msisdn')
    .filter(function () { return String($(this).text() || '').trim() === 'New Service'; })
    .closest('.vha-ign-tile');

  $newServiceTiles.each(function () {
    const $tile = $(this);
    const $selectBtn = $tile.find('.vha-ign-action-section .other-select');
    $selectBtn.removeClass('selected').text('Select').css('background-color', '');
  });

  // 3) Fallback: clear any remaining hard-bundle tile marked Selected (defensive)
  $('.vha-ign-tile .vha-ign-action-section .other-select.selected')
    .removeClass('selected')
	.text('Select')
    .css('background-color', '');

} catch (e) {
  console.error('Hard-bundle tile "Selected" cleanup failed:', e);
}
``


  } catch (e) {
    console.error('removeHardBundleFromCart error:', e);
  }
}//navya-09-01-2026 4492
/** Reuse the pause overlay pattern to show our warning (same primary button class) */
function showHardBundleChangePopup(handlers) {
  try {
    $('.vha-ign-popup-overlay').remove();
    $('body').append(`
      <div class="vha-ign-popup-overlay">
        <div class="vha-ign-popup-box">
          <div class="vha-ign-popup-header">
            <span><h3>This will remove a predefined bundle from the cart</h3></span>
            <button class="vha-ign-close-btn">×</button>
          </div>
          <div id="VHAAlertMessageParent">
            <div class="vha-ign-popup-body">
              <p>
                Some items on this service are part of a predefined bundle.
                The selected updates to those items will cause the entire bundle to be removed from the cart.
              </p>
            </div>
          </div>
          <div class="vha-ign-popup-footer">
            <button class="vha-ign-goBack-btn">Go back</button>
            <button class="vha-ign-exit-btn">Ok, continue</button>
          </div>
        </div>
      </div>
    `);

    $('.vha-ign-close-btn, .vha-ign-goBack-btn').off('click').on('click', function () {
      try { handlers?.onClose?.(); } catch (e) {}
    });
	//navya-09-01-2026 end 
    $('.vha-ign-exit-btn').off('click').on('click', function () {
      try { handlers?.onContinue?.(); } catch (e) {}
    });
  } catch (e) {
    console.error('showHardBundleChangePopup error:', e);
  }
}//Navya-08-01-2026-4492 end
//hardbundle validation
	   function extractNames(items) {
  if (!Array.isArray(items)) return [];
  return items
    .filter(item => item && typeof item === 'object' && 'Name' in item)
    .map(item => String(item.Name));
}

function collectNamesFromCart(cartJSON) {
  const result = []; // one entry per service

  // Defensive checks in case any path is missing
  const bundles = cartJSON?.bundles?.[0]?.Bundle;
  if (!Array.isArray(bundles)) return result;

  bundles.forEach(bundle => {
    if (bundle?.BundleCategory !== 'HardBundle') return;

    const services = bundle?.services;
    if (!Array.isArray(services)) return;

    services.forEach(service => {
      const deviceNames = extractNames(service?.DeviceItem);
      const planNames = extractNames(service?.PlanItem);

      // Save per-service details (include MSISDN if available)
      result.push({
        MSISDN: service?.MSISDN ?? null,
        deviceNames, // array of strings
        planNames    // array of strings
      });
    });
  });

  return result;
}
	   

function validateHardBundleForNewService(Id) {
  try {
    // 1) DOM gate: are we editing a New Service HardBundle container?
    var $newSvcEditing = $(`.cart-container[id^='New-Service-${Id}'][data-bundletype='HardBundle']`);
    if ($newSvcEditing.length === 0) {
      // Ensure any old banner is removed to avoid stale gates
      $(".vha-hardbundle-warning").remove();
      return false;
    }

    // 2) Extract the service Id (QLI-####) from the editing container id
    //    Example: id="New-Service-QLI-3607" -> serviceKey = "QLI-3607"
    var newSvcContainerId = String($newSvcEditing.attr("id") || "");
    var serviceKeyMatch = newSvcContainerId.match(/QLI-\d+/);
    var serviceKey = serviceKeyMatch ? serviceKeyMatch[0] : "";   // "QLI-3607"
    if (!serviceKey) {
      // If we can't resolve the service key, bail safely
      $(".vha-hardbundle-warning").remove();
      return false;
    }
    var names = collectNamesFromCart(cartJSON) || [];

    // 5) Scope to NEW SERVICE only: MSISDN === "New Service"
    var scoped = names.filter(function (svc) {
      return svc && typeof svc.MSISDN === "string" && svc.MSISDN === "New Service";
    });

    // Nothing to show? Clean up and exit
    if (scoped.length === 0) {
      $(".vha-hardbundle-warning").remove();
      return false;
    }

    // 6) Build bullet list entries: "New Service | plan | device"
    var bulletsHtml = names.map(function (svc) {
      var msisdn = svc.MSISDN || "New Service";
      var plan = (Array.isArray(svc.planNames) ? svc.planNames : []).filter(Boolean).join(", ");
      var device = (Array.isArray(svc.deviceNames) ? svc.deviceNames : []).filter(Boolean).join(", ");

      var parts = [];
      parts.push('<span class="vha-hardbundle-col vha-msisdn">' + msisdn + '</span>');
      if (plan && plan !== "-") {
        parts.push('<span class="vha-hardbundle-col vha-plan">' + plan + '</span>');
      }
      if (device && device !== "-") {
        parts.push('<span class="vha-hardbundle-col vha-device">' + device + '</span>');
      }

      return '<li class="vha-hardbundle-line">' + parts.join(' | ') + '</li>';
    }).join("");

    // 7) Compose the banner (use your styling and message verbatim)
    var warning = [
      '<div class="VHA-ign-current-plan-warning-box vha-hardbundle-warning">',
        '<span class="VHA-ign-warning-icon">',
          '<img src = "images/custom/vha-scj-warningIcon_10_10.svg">',
        '</span>',
        '<span class="VHA-ign-warning-text">',
          'The following items are part of a predefined bundle. The entire bundle will be removed if they are updated:',
          '<ul class="vha-hardbundle-list">', bulletsHtml, '</ul>',
        '</span>',
      '</div>'
    ].join("");

    // 8) Remove any prior hardbundle warning to avoid duplicates, then inject
    $(".vha-hardbundle-warning").remove();
    $(".vha-ign-EditPlanInfo").after(warning);

    return true;
  } catch (e) {
    // Fail safe: remove prior banner and return false
    console.error("validateHardBundleForNewService error:", e);
    $(".vha-hardbundle-warning").remove();
    return false;
  }
}

	function buildCart(bundleInput){
		const cart ={
			newService :[],
			existingService:[]
		}
		const data = typeof bundleInput === "string" ? JSON.parse(bundleInput) : bundleInput;

		const bundles =data.bundles || data;
		const bundlearray = Array.isArray(bundles) ? bundles :[bundles];
		bundlearray.forEach(bundle =>{
			const bundleData = bundle["Bundle"];
			bundleData.forEach(bundletype =>{
			if(bundletype.BundleSelection == "Not Interested" || bundletype.BundleSelection == "Not Interested All") return;
			bundletype.services.forEach(service => {
			  if(bundletype.BundleCategory == "HardBundle"){
			$(".upgrade-box[data-BundleType='HardBundle']").remove();
			$(".cart-container[data-BundleType='HardBundle']").remove();
		  }
		   if(service.Action == "Not Interested") return;
				const serviceWithBundle ={
					bundle: bundletype.BundleCategory,
					...service
				};
			
			if(service.MSISDN =="New Service" || service.MSISDN =="" || service.MSISDN == null || service.MSISDN =="Dummy" ){

				cart.newService.push(serviceWithBundle);
			}else{
				cart.existingService.push(serviceWithBundle);
			}
			});
		  });
		});
		return cart;
	}
function mergeNewServicesById(newServiceArr) { //Shital-06/01/2026- new service issue
  if (!Array.isArray(newServiceArr)) return [];

  // Prefer PickAndMix for display bundle when any source has it
  const bundleCanonical = (existing, incoming) => {
    if (existing === 'PickAndMix' || incoming === 'PickAndMix') return 'PickAndMix';
    return existing || incoming;
  };

  // Generic de-dupe collector
  const pushUnique = (target, items, keyFn) => {
    if (!Array.isArray(items)) return;
    const seen = new Set(target.map(keyFn));
    items.forEach(item => {
      const key = keyFn(item);
      if (!seen.has(key)) { target.push(item); seen.add(key); }
    });
  };

  // Safely stringify numbers
  const priceKey = v => {
    const n = Number(v || 0);
    return Number.isFinite(n) ? n.toFixed(2) : String(v ?? '');
  };

  // --- KEY BUILDERS WITH ItmbundleName ---
  const devKey  = (d, parentBundle) =>
    `${d.Type}|${d.Name}|${priceKey(d.OrigPrice)}|${(d.Action || '').toUpperCase()}|${(d.ItmbundleName || '').toUpperCase()}`;
  const sdKey   = (d, parentBundle) =>
    `${d.Type}|${d.Name}|${priceKey(d.OrigPrice)}|${(d.Action || '').toUpperCase()}|${(d.ItmbundleName || '').toUpperCase()}`;
  const accKey  = (a, parentBundle) =>
    `${a.Type}|${a.Name}|${priceKey(a.OrigPrice)}|${(a.Action || '').toUpperCase()}|${(a.ItmbundleName || '').toUpperCase()}`;
  const planKey = (p, parentBundle) =>
    `${p.Type}|${p.Name}|${priceKey(p.OrigPrice)}|${(p.Action || '').toUpperCase()}|${(p.ItmbundleName || '').toUpperCase()}`;

  // Offers/mspOffers de-dup: OfferName + Product_ID + Itmbundlename
  const offerKey = (o, parentBundle) =>
    `${(o?.OfferName || '').toUpperCase()}|${String(o?.Product_ID ?? '')}|${(o?.ItmbundleName || parentBundle || '').toUpperCase()}`;

  const byId = new Map();

  newServiceArr.forEach(src => {
    const id = src && src.Id;
    if (!id) { byId.set(Symbol('no-id'), src); return; }

    if (!byId.has(id)) {
      byId.set(id, {
        ...src,
        DeviceItem: Array.isArray(src.DeviceItem) ? [...src.DeviceItem] : [],
        SDItem:     Array.isArray(src.SDItem)     ? [...src.SDItem]     : [],
        AccItem:    Array.isArray(src.AccItem)    ? [...src.AccItem]    : [],
        PlanItem:   Array.isArray(src.PlanItem)   ? [...src.PlanItem]   : [],
        offers:     Array.isArray(src.offers)     ? [...src.offers]     : [],
        mspOffers:  Array.isArray(src.mspOffers)  ? [...src.mspOffers]  : [],
        bundle:     src.bundle
      });
    } else {
      const tgt = byId.get(id);
      const parentBundleForSrc = src.bundle;

      if (Array.isArray(src.DeviceItem)) pushUnique(tgt.DeviceItem, src.DeviceItem, x => devKey(x, parentBundleForSrc));
      if (Array.isArray(src.SDItem))     pushUnique(tgt.SDItem,     src.SDItem,     x => sdKey(x, parentBundleForSrc));
      if (Array.isArray(src.AccItem))    pushUnique(tgt.AccItem,    src.AccItem,    x => accKey(x, parentBundleForSrc));
      if (Array.isArray(src.PlanItem))   pushUnique(tgt.PlanItem,   src.PlanItem,   x => planKey(x, parentBundleForSrc));
      if (Array.isArray(src.offers)) {
        pushUnique(tgt.offers, src.offers, x => offerKey(x, parentBundleForSrc));
      }
     /* if (Array.isArray(src.mspOffers)) {
        pushUnique(tgt.mspOffers, src.mspOffers, x => offerKey(x, parentBundleForSrc));
      }*/

      // Prefer PickAndMix as canonical display bundle
      tgt.bundle = bundleCanonical(tgt.bundle, src.bundle);
    }
  });

  return Array.from(byId.values());
}

	function NewServiceCart(newService){
		 NewServiceTotal = 0.00;
		TotalDiscountNew=0.00;
		let container = "";
        $(".vha-ign-New-services > .cart-container").empty();
		newService.forEach((itm, index) => {
		  
									//if (itm.CartStatus == "" || itm.CartStatus == null && (itm.CartStatus != "addedToCart" && itm.CartStatus != "UpdateinProgress")) {
										container = `<div class="cart-container" id="New-Service-` + itm.Id + `" data-bundletype="` + itm.bundle + `">
												<div class="cart-items-container">
													<div class="item-header d-flex">
														<span class="header-text font-weight-bold">New Service ` + (index + 1) + `</span>
														<div class="MSISDNStatus SOrange vha-ign-forceHide">
														<div class="Statusimg vha-ign-forceHide"><img src="images/custom/menu-icons/green_tick_24x24.svg"></div>Currently Editing
														 </div>
														<img src="images/custom/menu-icons/arrow_downMenu.svg" class="arrow-icon rotate"></div>
														<div class="sec-container" style="">
															<div id="prod-list" class="prod-list">`;
				
										$.map(itm.DeviceItem, function (dev) {
											if (dev.Name) {
												if(dev.Action == "Not Interested") return;
												container += `<div id="prod" class="prod row">
													<img src="`+VHAAppUtilities.GetDeviceIcon(dev.Type)+`" alt="img" class="header-icon cart-icon mr-3">
														<span class="item">` + dev.Name + `</span>
														<span class="item-list-price toAdd">$`+ dev.OrigPrice + `</span>
													</div>`;
													NewServiceTotal+=Number(dev.OrigPrice);
											}
										});
										$.map(itm.SDItem, function (SD) {
											if (SD.Name) {
												if(SD.Action == "Not Interested") return;
												container += `<div id="prod" class="prod row">
														<img src="`+VHAAppUtilities.GetDeviceIcon(SD.Type)+`" alt="img" class="header-icon cart-icon mr-3">
															<span class="item">` + SD.Name + `</span>
															<span class="item-list-price toAdd">$`+ SD.OrigPrice + `</span>
														</div>`;
														NewServiceTotal+=Number(SD.OrigPrice);
											}
										});
										$.map(itm.PlanItem, function (PItem) {
											if (PItem.Name) {
												if(PItem.Action == "Not Interested") return;
												container += `<div id="prod" class="prod row">
														<img src="`+VHAAppUtilities.GetDeviceIcon(PItem.Type)+`" alt="img" class="header-icon cart-icon mr-3">
															<span class="item">` + PItem.Name + `<br><div class="vha-ign-prop-n">`+itm.PropositionName +`</div></span>
															<span class="item-list-price toAdd">$`+ PItem.OrigPrice + `</span>
														</div>`;
														NewServiceTotal+=Number(PItem.OrigPrice);
											}
										});
										/*if (itm.PlanItem[0]?.Name) {
											if(itm.PlanItem[0].Action == "Not Interested") return;
											container += `<div id="prod" class="prod row">
																<img src="`+VHAAppUtilities.GetDeviceIcon(itm.PlanItem[0].Type)+`" alt="img" class="header-icon cart-icon mr-3">
																	<span class="item">` + itm.PlanItem[0].Name + `</span>
																	<span class="item-list-price toAdd">$`+ itm.PlanItem[0].OrigPrice + `</span>
																</div>`;
																NewServiceTotal+=Number(itm.PlanItem[0].OrigPrice);
										}*/
										$.map(itm.offers, function (off) {
											if (off.OfferName) {
												const discount = off.RewardValue ? `-$${off.RewardValue}` : "-$0.00";
												container += `<div id="prod" class="prod row">
														<img src="`+VHAAppUtilities.GetDeviceIcon(off.Type)+`" alt="img" class="header-icon cart-icon mr-3">
															<span class="item">` + off.OfferName + `</span>
															<span class="item-list-price toSubtract">`+ discount + `</span>
														</div>`;
												TotalDiscountNew +=Number(off.RewardValue);
						
											}
										});
										//Shital-06/01/2026-start
										$.map(itm.mspOffers, function (msp) {
										  if (msp.OfferName) {
											const discount = msp.RewardValue ? `-$${msp.RewardValue}` : "-$0.00";
											container += `
											  <div id="prod" class="prod row">
												${VHAAppUtilities.GetDeviceIcon(msp.Type)}
												<span class="item">${msp.OfferName}</span>
												<span class="item-list-price toSubtract">${discount}</span>
											  </div>`;
											TotalDiscountNew += Number(msp.RewardValue || 0);
										  }
										});
										//Shital-06/01/2026-End	
										
										closer = `</div>
														<div id="item-cust-sec` + itm.Id + `" class="item-cust-sec row">
															<button data-id="` + itm.Id + `" id="item-edit-btn-` + itm.Id + `" data-btnbundletype="` + itm.bundle + `" class="item-edit-btn">Edit</button>
															
														</div>
													</div>
												</div>
											</div>`
			
										container = container + closer;
										/*<select id="opt-drop` + itm.Id + `" class="opt-drop">
																<option selected disabled value=""></option>
																<option value="remove">Remove</option>
															</select>*/
										$('#vha-ign-New-services .rem-all-serv-sec').before(container);
										itm.CartStatus = "addedToCart";
										itm.Action = "Add";
										itm.Mode = "Saved";
				
										container = "";
									//	calcServiceTotal(`cart-container-` + itm.Id);
										$('.rem-all-serv-sec').off('click').on('click', function () {
											  $(".vha-ign-New-services > .cart-container").empty();
											  removeNewService();
										});
											function removeNewService(){
												cartJSON.bundles[0].Bundle = $.map(cartJSON.bundles[0].Bundle, function (Nbundle){
													
													Nbundle.services = $.grep(Nbundle.services, function(s){ return (s.MSISDN != "Dummy" && s.MSISDN != "New Service")});
													return Nbundle.services.length ? Nbundle : null;
												});
												//due today logic
												$("#vha-subtotal-amount").text("$"+SiebelApp.S_App.NewSubtotal);
												$("#vha-rec-amount").text("-$"+SiebelApp.S_App.NewtDiscount);
												$("#vha-Total-bill").text("$"+SiebelApp.S_App.Newtotal);

												if(!cartJSON.bundles[0].Bundle || cartJSON.bundles[0].Bundle.length == 0 ){
													delete cartJSON.bundles[0].Bundle;
													// add code to disable express button
													$("#vha-ig-msp-offer-btn").prop("disabled", true);
							$(" .VHACartbottombtns .siebui-icon-viewoffer").prop("disabled",true);
							$(" .VHACartbottombtns .siebui-icon-gotoexpressfulfilment").prop("disabled",true);
												}
												
											}

										$('.item-header').off('click').on('click', function () {
											const Accrbody = $(this).next('.sec-container');
											const Accrarrow = $(this).find('.arrow-icon');
											Accrbody.slideToggle("slow");
											Accrarrow.toggleClass('rotate');
										});
			              $('#item-edit-btn-'+itm.Id).off('click').on('click', function() {
							  $("#vha-ig-msp-offer-btn").prop("disabled", true);
							$(" .VHACartbottombtns .siebui-icon-viewoffer").prop("disabled",true);
							$(" .VHACartbottombtns .siebui-icon-gotoexpressfulfilment").prop("disabled",true);
							if(!validateHardBundleForNewService(itm.Id)){
								 $(".vha-hardbundle-warning").remove();
									console.log("not a hard bundle validation ");
								}
								 EditCartJson = JSON.parse(JSON.stringify(cartJSON));
							   let sId = $(this).attr('data-id');
							   VHAAppUtilities.ServiceStatus("New Service","Currently editing",sId);
							   $(".chevronimg").removeClass("arrow_disabled");
							$(".siebui-button-secondary").removeClass("arrow_disabled");
							   var servName = $(this).closest('.cart-items-container').find(".header-text").html();
							   var sApplet = SiebelApp.S_App.GetActiveView().GetApplet('VHA Customized recommendations Applet');
											if(sApplet && sId != ''){
												if(servName.indexOf('New Service') > -1){
												SiebelApp.S_App.sMSISDN = 'NewService';
												}else{
													SiebelApp.S_App.sMSISDN = sId;
												}
								//Shital-06/01/2026-start
								SiebelApp.S_App.sServiceId = sId;               // use the QLI-#### Id from the New Service card
								//Navya-08-01-2026-4492 start
								window.snapshotBaselineOnEditStart(sId);
								//Navya-08-01-2026-4492 end 
								SiebelApp.S_App.sMSISDN    = 'NewService';      // editing context for PM tiles
								if (typeof sApplet?.GetPModel?.()?.GetRenderer?.()?.ensurePickAndMixServiceShellById === "function") {
								  sApplet.GetPModel().GetRenderer().ensurePickAndMixServiceShellById(sId);
								} //Shital-06/01/2026-end
												sApplet.GetPModel().GetRenderer().CustomRecommBuild();
												var row2 = $(".vha-ign-recm-C1-row2 .siebui-collapsible-applet-content");
									var row3=$(".vha-ign-recm-C1-row3 .vha-ign-recom-sec-header")
									if(row3.is(":visible"))  $(".vha-ign-percollapseimg").click(); 
									if(row2.is(":visible"))  $(".siebui-btn-icon-collapsed").click();
									$('#CustRecomContent').removeClass('VHAIGNDisplayNone'); // lakshmi 0611
											}
							   $.each(cartJSON.bundles[0].Bundle, function(index, bundle){
								  let bundleName =bundle.BundleName;
								  let BundleCategory =bundle.BundleCategory;
							   $.each(bundle.services, function(index, service){
								   if (service.Id == sId){
									   var curStatus = service.CartStatus;
									   service.CartStatus = "UpdateinProgress";
									   let ServiceCategory = service.PlanItem[0].Category;
									   var EditPlanDeviceName = service.PlanItem[0].Name +" - "+ service.PropositionName ;
									   //expose message in left pane
									   $('#CustRecomOne').addClass("vha-ign-forceHide").removeClass("vha-ign-forceHide");
									   $('#btnCancelEditPlan').attr('data-id', sId)
									    $('#btnCancelEditPlan').attr('data-status', curStatus)
										$('#EditPlanDeviceName').text(EditPlanDeviceName);
										$('#EditPlanName').text(servName);
									   $('#New-Service-' + itm.Id).addClass("editing");
									   $('#btnCancelEditPlan').off('click').on('click', function() {
										  cartJSON = JSON.parse(JSON.stringify(EditCartJson));
										   let divId = $(this).attr('data-id');
										   VHAAppUtilities.ServiceStatus("New Service","remove",divId);
										   let curStatus = $(this).attr('data-status');
										   $('.cart-container .cart-container-editing').removeClass("displaynone");
										 var currentBundle = cartJSON.bundles[0].Bundle.find( b => b.BundleName == bundleName && b.BundleCategory == BundleCategory)
										 if(currentBundle){
											  var CurrentService = currentBundle.services.find(s => s.Id == divId);
											  if(CurrentService){
												   CurrentService.CartStatus = curStatus;
												   $('#CustRecomOne').addClass("vha-ign-forceHide");
												   $('#New-Service-' + itm.Id).removeClass("editing");
												   //switch button
											  }
											   
										 }
									   });
									
									       
								    }
								  			   
							   });
							   });
							  
							});
							
							
							
								
								//	} else {}
							
		 });
	}
	function existingServiceCart(existingService){
		TotalDiscountold=0.00;
		ExServiceTotal=0.00;
		$('.Strike').removeClass('Strike');
		//$('.MSISDNStatus').removeClass('vha-ign-forceHide').addClass('vha-ign-forceHide');
		  existingService.forEach(itm => {  
		  const $existingcard =$(`#MSISDN-${itm.MSISDN}`);
		  $existingcard.attr("data-BundleType", itm.bundle);
			 VHAAppUtilities.ServiceStatus("Existing Service","Edited",itm.MSISDN);
		/*  $existingcard.find('.MSISDNStatus').removeClass('vha-ign-forceHide');
		  $existingcard.find('.MSISDNStatus img').removeClass('vha-ign-forceHide');
		  $existingcard.find('.MSISDNStatus').text("Edited") 
		  $existingcard.find('.MSISDNStatus img').removeClass('sGray');
			  $existingcard.find('.MSISDNStatus img').removeClass('SOrange');
		$existingcard.find('.MSISDNStatus').addClass('sGreen');*/
		  if($existingcard.length === 0) return;
		  const $childList = $existingcard.find('.prod-list');
		  let $RemoveupgradeBox = $existingcard.find('.upgrade-box');
		  if($RemoveupgradeBox.length > 0){
			  $RemoveupgradeBox.remove();
		  }
		  Object.keys(itm || {}).forEach(NewType =>{
			let NewItems=itm["PlanItem"];
			let deviceItems=itm["DeviceItem"];
			let devicePresent="N";  						   
			//if(!Array.isArray(NewItems)) NewItems = [NewItems];
			  let planPrice=0;
			  if(NewType=="PlanItem" && NewItems.length){
			$childList.find(`.prod[data-type="RatePlan"]`).each(function(){
			  $(this).addClass('Strike');
				let planP= $(this).find(".item-list-price").text();
				planPrice=Number(planP.replace(/[^0-9.-]+/g,""));
			});
			  }
			  if(NewType=="DeviceItem" && deviceItems.length ){
			$childList.find(`.prod[data-type="AssetLineItemGPP"]`).each(function(){
				  devicePresent="Y";
			 });
			  }
			let $upgradeBox =$existingcard.find('.upgrade-box');
			 if($upgradeBox.length > 0){
			let $upgradeSection = $upgradeBox.find('.upgrade-section');
			 }
			if($upgradeBox.length === 0){
			  $upgradeBox =$('<div>',{class:'upgrade-box',
				'data-bundletype' : itm.bundle,
				html:'<div class="Upgrade-header">Upgrade:</div>'
			  });
			  $upgradeSection =$('<div>',{class:'upgrade-section'});
			  $upgradeBox.append($upgradeSection)
			
			var upgradeValidation =`
			<div class="vha-ign-upgradeValidation vha-ign-forceHide">
			<div class="vha-infoEditICON">i</div>
			<div class="vha-ign-upgradeValidationtext">
			Early upgrade. Any remaining device balance will need to be paid
			</div>
			</div>`;
				$upgradeBox.append(upgradeValidation);
			
			  $childList.append($upgradeBox);
			}
			if(devicePresent == "Y"){
				$upgradeBox.find(".vha-ign-upgradeValidation").removeClass("vha-ign-forceHide");
			}																										
			if(["Action","CartStatus","MSISDN","PropositionName","PropSAMId","bundle"].includes(NewType)) return;
			const prod = itm[NewType];
			  const chilDataAttrs1 ={};
			if(Array.isArray(prod)){
			prod.forEach(newDev=> {
				if(newDev.Action == "Not Interested") return;
				const icon =VHAAppUtilities.GetDeviceIcon(newDev.Type) || "";
			   const icontag = `<img src="${icon}" class="header-icon cart-icon mr-3"></img>`;
				const price = newDev.OrigPrice ? `$${newDev.OrigPrice}` : "$0.00";
			 //const PlanPropositionName = (newDev.type === 'PlanItem' && itm[Plan_child_MSISDN_prop])
			  //  ? `<div class="child-msisdn-prop"> ${node[Plan_child_MSISDN_prop]}</div>`:'';
			const PlanPropositionName = (newDev.Type === 'Plan')
				? `<div class="child-msisdn-prop"> ${itm["PropositionName"]}</div>`:'';
			 chilDataAttrs1['data-type'] = newDev.type;
				if(NewType == "offers"){
					const discount = newDev.RewardValue ? `-$${newDev.RewardValue}` : "-$0.00";
					const $newITEMoffer = $('<div>',{
						class: 'prod',
						...chilDataAttrs1,
						html:`
						<div class="child-body row">
						${icontag}
						<span id="item" class="item">` + newDev.OfferName + `</span>
						<span id="price" class="item-list-price">${discount}</span>
						</div>
						${PlanPropositionName}
						</div>
						`
					});
					TotalDiscountold +=Number(newDev.RewardValue);
					 $upgradeSection.append($newITEMoffer);
				}else{
					const $newITEM = $('<div>',{
						class: 'prod',
						...chilDataAttrs1,
						html:`
						<div class="child-body row">
						${icontag}
						<span id="item" class="item">${VHAAppUtilities.formatName(newDev)}</span>
						<span id="price" class="item-list-price">${price}</span>
						</div>
						${PlanPropositionName}
						</div>
						`
					});
					if(planPrice > 0){
						ExServiceTotal+=Number(newDev.OrigPrice - planPrice);
					}else{
					ExServiceTotal+=Number(newDev.OrigPrice);
					}
					 $upgradeSection.append($newITEM);
				}
				
				  
		  });
		}
		  });
		  });
	}
    VHA_Device_Recommendations_ViewPR.prototype.EndLife = function () {
     // EndLife is where we perform any required cleanup.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHA_Device_Recommendations_ViewPR.superclass.EndLife.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    return VHA_Device_Recommendations_ViewPR;
   }()
  );
  return "SiebelAppFacade.VHA_Device_Recommendations_ViewPR";
 })
}
