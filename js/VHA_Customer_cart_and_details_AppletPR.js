//Regenerate using:https://duncanford.github.io/prpm-code-generator/?prpm=PR&object=DesktopForm&name=VHA_Customer_cart_and_details_Applet&userprops=&comments=Yes&logging=No
if (typeof(SiebelAppFacade.VHA_Customer_cart_and_details_AppletPR) === "undefined") {

 SiebelJS.Namespace("SiebelAppFacade.VHA_Customer_cart_and_details_AppletPR");
 define("siebel/custom/VHA_Customer_cart_and_details_AppletPR", ["siebel/phyrenderer"],
  function () {
   SiebelAppFacade.VHA_Customer_cart_and_details_AppletPR = (function () {

    function VHA_Customer_cart_and_details_AppletPR(pm) {
     SiebelAppFacade.VHA_Customer_cart_and_details_AppletPR.superclass.constructor.apply(this, arguments);
    }
    
    SiebelJS.Extend(VHA_Customer_cart_and_details_AppletPR, SiebelAppFacade.PhysicalRenderer);
	const Plan_child_MSISDN_prop = "Proposition";
		let Existingdiscount=0.00;
		let FinalSubtotal=0.0;
		let grandTotal=0.00;				  
    VHA_Customer_cart_and_details_AppletPR.prototype.Init = function () {
     // Init is called each time the object is initialised.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHA_Customer_cart_and_details_AppletPR.superclass.Init.apply(this, arguments);
     // Add code here that should happen after default processing

    }

    VHA_Customer_cart_and_details_AppletPR.prototype.ShowUI = function () {
     // ShowUI is called when the object is initially laid out.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHA_Customer_cart_and_details_AppletPR.superclass.ShowUI.apply(this, arguments);
     // Add code here that should happen after default processing
	 //const billingID = copyJson?.billingID;
	 const selectedBillNumber = SiebelApp.S_App.GetProfileAttr("selectedBillingAccount");
	 const CustDetails = VHAAppUtilities.ExistingCustdeatilsWF(selectedBillNumber);
	 const resultSetBS = CustDetails?.GetChildByType("ResultSet");
	 const finalOutput = resultSetBS?.childArray?.[0]?.childArray?.[0]?.childArray?.[0]?.childArray?.[0];
	 let Jsonresult = VHAAppUtilities.psToJSON(finalOutput);
	 showCustomerIntent(copyJson);
	 fetch_cust_detail(resultSetBS);
   //  console.log(JSON.stringify(Jsonresult, null ,2));
	if(Jsonresult != null){
     renderExistingService(Jsonresult);
	 SiebelApp.S_App.grandTotal = grandTotal;
	  SiebelApp.S_App.Existingdiscount=Existingdiscount;
	  SiebelApp.S_App.FinalSubtotal =FinalSubtotal;
	}
	}
    VHA_Customer_cart_and_details_AppletPR.prototype.BindData = function (bRefresh) {
     // BindData is called each time the data set changes.
     // This is where you'll bind that data to user interface elements you might have created in ShowUI
     // Add code here that should happen before default processing
     SiebelAppFacade.VHA_Customer_cart_and_details_AppletPR.superclass.BindData.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    VHA_Customer_cart_and_details_AppletPR.prototype.BindEvents = function () {
     // BindEvents is where we add UI event processing.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHA_Customer_cart_and_details_AppletPR.superclass.BindEvents.apply(this, arguments);
     // Add code here that should happen after default processing
     	   $('.item-header').click(function() {
			   const Accrbody = $(this).next('.sec-container');
			   const Accrarrow = $(this).find('.arrow-icon');
   
			   Accrbody.slideToggle();
			   Accrarrow.toggleClass('rotate');
		   });	
		   		// view offer details button sowmya
		$('.siebui-icon-viewoffer').on('click', function() {
			function renderExisting() {
				   const existingService = document.querySelectorAll("#vha-ign-Existing-services .cart-items-container");
				   const elist = Array.from(existingService).map(container => {
					   const clone = container.cloneNode(true);
					   clone.querySelectorAll('.item-cust-sec, .arrow-icon').forEach(el => el.remove());
					   return clone.outerHTML;
				   });
				   return elist.join('');
			   }
 
			  function renderNew() {
				  const newService = document.querySelectorAll("#vha-ign-New-services .cart-items-container");
				  const nlist = Array.from(newService).map(container => {
					  const clone = container.cloneNode(true);
					  //const infoCircle = document.createElement('span');
					  //infoCircle.innerHTML = '<img src="images/custom/menu-icons/Tooltip_20x20.svg" alt="img" class="header-icon cart-icon ml-auto  mr-1">';
					 // clone.querySelector('.item-list-price').prepend(infoCircle);
					  clone.querySelectorAll('.item-cust-sec, .arrow-icon').forEach(el => el.remove());
					  return clone.outerHTML;
				  });
				  return nlist.join('');
			  }
 
			  function renderOfferUI() {
				  const offer = document.querySelector(".vha-ign-offer-UI");
				  if (!offer) return "<p>No bill found</p>";
				  const clone = offer.cloneNode(true);
				  const dueToday = clone.querySelector(".vha-due-today");
				  if (dueToday) dueToday.remove();
				  const quoteBtns = clone.querySelector(".VHACartbottombtns");
				  if (quoteBtns) quoteBtns.remove();
				  return clone.outerHTML;
			  }
 
			// Overlay (dark background)
			const overlayHtml = `<div id="offerOverlay" class="offerOverlay"></div>`;
			 const popupHtml = `
<div id="offerPopup" class="offerPopup">
<div id="details-title" class="details-title">
<h3>View Offer Details</h3>
<button id="closePopup" class="button">✖</button>
</div>
<hr/>
<div class="body">
<div class="body-details">
<h4>Account level products
<span class="amt">-$0.00</span>
</h4>
<p class="return">No account level products.<p>
</div>
<div class="service">
<h4>Existing services</h4>
<div id="popupExisting" class="popupExisting"></div>
</div>
<div class="service">
<h4>New services</h4>
<div id="popupNew" class="popupNew"></div>
</div>
<div id="popupBill" class="popupBill"></div>
<button type="button" id="closePopup" class="btn btn-danger" data-bs-dismiss="modal">Close</button>
</div>
</div>
				  `;
			// Append overlay + popup
				$('body').append(overlayHtml).append(popupHtml);
			// Close button handler
				$('#closePopup, #offerOverlay').on('click', function () {
				  $('#offerOverlay, #offerPopup').remove();
				});
			document.querySelector(".popupExisting").innerHTML=renderExisting();
			document.querySelector(".popupNew").innerHTML=renderNew();
			document.querySelector(".popupBill").innerHTML=renderOfferUI();
		});
		   //Apply MSP Offer Sowmya
		$('#vha-ig-msp-offer-btn').off('click').on('click', function () {
			if ($("#vha-ign-New-services .cart-container").length > 0 || $('#vha-ign-Existing-services').find('div#prod-list-title').length > 0) {
				var inpRowSet = SiebelApp.S_App.NewPropertySet();
				inpRowSet.SetType("InputRowSet");
				if (cartJSON && Array.isArray(cartJSON.bundles) && cartJSON.bundles.length > 0) {
					console.log("bundles found:", cartJSON.bundles.length);
					$.each(cartJSON.bundles[0].Bundle, function(i, bundle){
						$.each(bundle.services, function(i, service){
							console.log("service found:", service);
							var row = SiebelApp.S_App.NewPropertySet();
							let SrvType = "";
							let AssetId = "";
							if (service.MSISDN && service.MSISDN !== "New Service") {
								SrvType = "Upgrade Service";
								let exService = ExMSISDNDetail.find(item => item.MSISDN === service.MSISDN);
								AssetId = exService ? exService.AssetId : "";
							} else {
								SrvType = "New Service";
								AssetId = "";
							}
							let PlanId = "";
							let ProposId = "";
							if (cartJSON.bundles[0].Bundle[0].BundleSelection === "Select" || cartJSON.bundles[0].Bundle[0].BundleSelection === "Mix") {
								let selectedPlan = service.PlanItem.find(plan => plan.Action === "Select");
								PlanId = selectedPlan ? selectedPlan.SAMProductID : "";
								ProposId = service.PropSAMId || "";
							} else {
								PlanId = "";
								ProposId = "";
							}
							console.log("Service found:",service.PropositionName,"-> SrvType:",SrvType);
							row.SetType("Row");
							row.SetProperty("RtQliId", service.Id);
							row.SetProperty("RtAssetId", AssetId);
							row.SetProperty("SrvType", SrvType);
							row.SetProperty("NewPlanId", PlanId);
							row.SetProperty("NewProposId", ProposId);
							inpRowSet.AddChild(row.Clone());
							row.Reset();
						});
					});
				}
				var wfInput = SiebelApp.S_App.NewPropertySet();
				var wfOutput = SiebelApp.S_App.NewPropertySet();
				wfInput.AddChild(inpRowSet);
				wfInput.SetProperty("BillAccId", SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA Ignite Parent Order Form Applet New'].GetBusComp().GetFieldValue("Billing Account Id")); 
				wfInput.SetProperty("Object Id", SiebelApp.S_App.GetActiveView().GetAppletMap()['VHA Ignite Parent Order Form Applet New'].GetBusComp().GetFieldValue("Id"));
				wfInput.AddChild(inpRowSet);
				console.log("MSP workflow input:",wfInput);
				wfOutput = VHAAppUtilities.CallWorkflow("VHA SSJ Calculate MSP Driver Process",wfInput);
				if(wfOutput){
					var sMSPrecords = wfOutput.GetChildByType("OutRowSet");
					console.log("PS", sMSPrecords);
					sMSPrecords = VHAAppUtilities.propertySetToJson(sMSPrecords);
					console.log("-----MSP Output-----");
					console.log("sMSPrecords:",sMSPrecords);
					console.log("Children count:",sMSPrecords.children?sMSPrecords.children.length:"no children");
					console.log("Root items available:", cartJSON.bundles[0].Bundle[0].services.map(svc => svc.MSISDN));
					if (sMSPrecords.children && sMSPrecords.children.length > 0) {
						sMSPrecords.children.forEach(msp => {
						    let targetService = null;
							if (msp.RtAssetId === "") {
								targetService = cartJSON.bundles[0].Bundle[0].services.find(svc => svc.Id === msp.RtQliId);
						    } else {
						        targetService = cartJSON.bundles[0].Bundle[0].services.find(svc => svc.MSISDN === msp.RtAssetId);
						    }
							if (targetService) {
						        console.log(`Assigning MSP: ${msp.ItmDiscName} to service: ${targetService.Id}`);
						        targetService.mspOffers = msp;
						    } else {
						        console.warn(`No matching service found for MSP: ${msp.RtQliId}`);
						    }
						});
						addMSPitems();
					}
				}else{
					console.log("No response from WF -'VHA SSJ Calculate MSP Driver Process'. Inputs: ", wfInput);
				}
			}else{
				alert("No services available to apply MSP offers ! Kindly add a new service to apply offers.");
			}
		});
		function addMSPitems() {
			const isEligible = (msp) => {
				const flag = msp?.NewMSPEligible ?? msp?.NEWMSPEligible ?? msp?.newmspleligible;
		        return String(flag).toUpperCase() === 'Y';
			};
		    const getLabel = (msp) => msp?.ItmDiscName ?? msp?.itmdiscname ?? 'MSP Offer';
		    const toMoney = (val) => {
		        const n = parseFloat(val);
		        return Number.isFinite(n) ? n.toFixed(2) : '0.00';
		    };
			cartJSON.bundles.forEach(bundleObj => {
				bundleObj.Bundle.forEach(bundle => {
					bundle.services.forEach(itm => {
						const msp = itm.mspOffers;
						if (!msp || !isEligible(msp)) return;
						const discName = getLabel(msp);
						const sMSPval = toMoney(msp.NewMSPDiscVal ?? msp.newmspdiscval ?? 0);
						let $prodList;
						if (itm.MSISDN && itm.MSISDN !== 'New Service') {
							$prodList = $(`.cart-items-container[data-msisdn="${itm.MSISDN}"] .prod-list`);
						} else {
							$prodList = $(`#New-Service-${itm.Id} .prod-list`);
							if (!$prodList || !$prodList.length) {
								$prodList = $(`#vha-ign-New-services .cart-items-container .prod-list`).first();
							}
						}
						if (!$prodList || !$prodList.length) {
							console.warn('MSP prod-list not found for service', itm.MSISDN || itm.Id);
							return;
						}
						$prodList.find('.mspoffer, .mspoffer-new').remove();
						const container = `<div id="prod" class="prod row mspoffer-new">
<img src="` + VHAAppUtilities.GetDeviceIcon("discount") + `" alt="img" class="header-icon cart-icon mr-3">
<span class="item">` + itm.mspOffers.ItmDiscName + `</span>
<span class="item-list-price toSubtract">$` + sMSPval + `</span>
</div>`;
						console.log(`Rendering MSP for ${itm.Id} (${itm.MSISDN || 'New Service'}): ${discName} -$${sMSPval}`);
						$prodList.append(container);
						console.log('MSP debug:', {id: itm.Id,msisdn: itm.MSISDN,eligible: itm.mspOffers?.NewMSPEligible,label: itm.mspOffers?.ItmDiscName,rawValue: itm.mspOffers?.NewMSPDiscVal,parsedValue: parseFloat(itm.mspOffers?.NewMSPDiscVal || 0)});
					});
				});
			});
			recalculateCartPrices();
		}
		function recalculateCartPrices() {
			let totalCartPrice = 0;
			const toNum = (val) => {
				const n = parseFloat(val);
		        return Number.isFinite(n) ? n : 0;
			};
			const isMSPEligible = (msp) => {
				if (!msp) return false;
				const flag = msp.NewMSPEligible ?? msp.NEWMSPEligible ?? msp.newmspleligible;
				return String(flag).toUpperCase() === 'Y';
			};
			cartJSON.bundles.forEach(bundleObj => {
				bundleObj.Bundle.forEach(bundle => {
					bundle.services.forEach(service => {
						let serviceTotal = 0;
						Object.keys(service).forEach(key => {
							const arr = service[key];
		                    if (Array.isArray(arr)) {
								arr.forEach(item => {
									const addVal = toNum(item.TotalPrice ?? item.OrigPrice ?? 0);
		                            serviceTotal += addVal;
									const subVal = toNum(item.DiscountPrice ?? 0);
									serviceTotal -= subVal;
									if (key === 'offers') {
										const rewardVal = toNum(item.RewardValue ?? 0);
		                                serviceTotal -= rewardVal;
									}
								});
							}
						});
						if (service.mspOffers && isMSPEligible(service.mspOffers)) {
							const mspVal = toNum(service.mspOffers.NewMSPDiscVal ?? service.mspOffers.newmspdiscval ?? 0);
		                    serviceTotal -= mspVal;
						}
						service.totalPrice = parseFloat(serviceTotal.toFixed(2));
						totalCartPrice += serviceTotal;
						let selector = service.MSISDN === "New Service"
							? `.cart-items-container .sec-container ${service.Id} #prod-list`
							: `#cart-items-container[data-msisdn="${service.MSISDN}"] #prod-list #prod`;
						$(selector).last().text('$' + service.totalPrice.toFixed(2));
					});
				});
			});
			$("#vha-Total-bill").text('$' + totalCartPrice.toFixed(2));
		}
    }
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


function validateHardBundle(msisdn) {
  // ---- Find the section for this MSISDN ----
  let $section = $(`#MSISDN-${msisdn}`);
  if ($section.length === 0) {
    $section = $(`section.cart-items-container[data-msisdn="${msisdn}"]`);
  }
  if ($section.length === 0) {
    console.warn('[validateHardBundle] No section found for MSISDN:', msisdn);
    return false;
  }

  // ---- Gate: Only proceed if this section is HardBundle ----
  const bundletype = ($section.attr('data-bundletype') || '').trim().toLowerCase();
  const isHardBundleSection = bundletype === 'hardbundle';

  if (!isHardBundleSection) {
    // Not a hard bundle: remove any previous warning in this section and bail
    $('.vha-hardbundle-warning').remove();
    return false;
  }

  // ---- Collect names from cart (your helper & data) ----
  const names = collectNamesFromCart(cartJSON) || [];
  const existing = names.filter(svc =>
    svc && typeof svc.MSISDN === 'string' && svc.MSISDN !== 'New Service'
  );

  // If there is nothing to list, remove prior warning and bail
  if (existing.length === 0) {
													  
    $('.vha-hardbundle-warning').remove();
    return false;
  }

  // ---- Build bullets: MSISDN | plan | device ----
  const bulletsHtml = names.map(function (svc) {
    const svcMsisdn = svc.MSISDN || '';
    const plan = (Array.isArray(svc.planNames) ? svc.planNames : [])
      .filter(Boolean).join(', ');
    const device = (Array.isArray(svc.deviceNames) ? svc.deviceNames : [])
      .filter(Boolean).join(', ');
	
    const parts = [];
    parts.push('<span class="vha-hardbundle-col vha-msisdn">' + svcMsisdn + '</span>');
    if (plan && plan !== '-') {
      parts.push('<span class="vha-hardbundle-col vha-plan">' + plan + '</span>');
    }
    if (device && device !== '-') {
      parts.push('<span class="vha-hardbundle-col vha-device">' + device + '</span>');
    }
    return '<li class="vha-hardbundle-line">' + parts.join(' | ') + '</li>';
  }).join('');

  // ---- Compose warning block ----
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

  // ---- Remove any previous warning in THIS section ----
  $('.vha-hardbundle-warning').remove();

  // ---- Inject warning near an anchor within THIS section ----
 $(".vha-ign-EditPlanInfo").after(warning);
  

  return true; // indicates HardBundle was found and warning rendered
}
	 

	function showCustomerIntent(copyJson) {
    const container = $("#vha-ign-cust-intent");
	const maincontainer = $('<div class= "custIntentContainer"></div>');
     const contexts = copyJson?.Contexts;

    const intentsByMSISDN = new Map();
    contexts.forEach(context => {
        const msisdn = context.ContextID;
        if (!intentsByMSISDN.has(msisdn)) {
            intentsByMSISDN.set(msisdn, []);
        }
        intentsByMSISDN.get(msisdn).push(context);
    });

    intentsByMSISDN.forEach((intentList, msisdn) => {
		const $section = $( `<section class = "cart-items-container"></section>`);
		const detailContainer = $('<div class="sec-container" style=""></div>');
        const primaryIntent = intentList.find(c => c.Key === 'PrimaryIntent');
		const plan = intentList[0]?.plan;
		const device = intentList[0]?.device;
		const detailsPart =[];
		if(plan != "" && plan != null){
		detailsPart.push(plan);
		}
		if(device != "" && device != null){
		detailsPart.push(device);
		}
		const subDetailsContainer = $(`<div class="VHA-ign-plan-details"></div>`);
		if(detailsPart.length > 1){
			const combinedDetails = detailsPart.join(' | ');
			subDetailsContainer.append(combinedDetails);
		}
		else{
			const details = detailsPart;
			subDetailsContainer.append(details);
		}
		detailContainer.append(subDetailsContainer);
        if (primaryIntent) {
            $section.append(`  <div class="item-header d-flex">
<span class="header-text font-weight-bold">${msisdn}</span>
<img src="images/custom/menu-icons/arrow_downMenu.svg" class="arrow-icon rotate">
</div>`);
             const primaryAction = primaryIntent.Value;
		
			const preferance = $(`<div class="VHA-ign-service-content"></div>`);
			if(msisdn.startsWith('New Service')){
				const service = primaryIntent.service;
				const primaryQuestion = primaryIntent.question;
				preferance.append(`<div class="VHA-ign-intent-item"><p><b>${service}</b></p></div>`);
				preferance.append(`<div class="VHA-ign-intent-item"><b>${primaryQuestion}&nbsp;&nbsp;</b> ${primaryAction}</div>`)
			}else{
				preferance.append(`<div class="VHA-ign-intent-item"><p><b>${primaryAction }</b></p></div>`);
			}
            intentList.forEach(context => {
                if (context.Key.startsWith('SecondaryIntent')) {
                    let question = context.question;
                    let value = context.Value;
                    preferance.append(`<div class="VHA-ign-intent-item"><b>${question}&nbsp;&nbsp;</b> ${value}</div>`);
                }
            });
 
			detailContainer.append(preferance);
            $section.append(detailContainer);
			maincontainer.append($section);
			container.append(maincontainer);
        }
    });
}
	function fetch_cust_detail (resultSet){
		 var accountHolderFname="";
		 var accountHolderLname="";
		 var EquipmentLimitRemaining ="";
		 var ApprovedServices ="";
		 var CreditCheckStatus ="";
		 var ActiveServices =""
			 if(resultSet != null){
				   accountHolderFname  = resultSet.GetProperty("FirstName");
				   accountHolderLname = resultSet.GetProperty("LastName");
				   SiebelApp.S_App.EquipmentLimitRemaining = Math.floor(resultSet.GetProperty("RemainingEquipmentLimit")*100)/100;
				   ApprovedServices = resultSet.GetProperty("ApprovedServices");
				   CreditCheckStatus = resultSet.GetProperty("CreditCheckStatus");
				   (CreditCheckStatus === "APPROVE" ? "Approved" : CreditCheckStatus);
				   ActiveServices = resultSet.GetProperty("ActiveServices");
				   $(" #accountHolderFname").text(accountHolderFname +" "+accountHolderLname);
				   $(" #EquipmentLimitRemaining").text('$' +SiebelApp.S_App.EquipmentLimitRemaining);
				   $(" #ApprovedServices").text(ApprovedServices);
				   $(" #CreditCheckStatus").text(CreditCheckStatus);
				   $(" #ActiveServices").text(ActiveServices);
		 }
		}



	function renderExistingService(jsonObj){
		if(!jsonObj.MSISDNDetails) return;
         
		const $app = $('#existingServContaier').empty();
		
		 Existingdiscount=0.00;
		 FinalSubtotal=0.00;
		grandTotal=0.00;		 

		var msisdnlist = jsonObj.MSISDNDetails;
		if(!Array.isArray(msisdnlist)) {
		  msisdnlist = msisdnlist ? [msisdnlist] : [];
		}
		ExMSISDNDetail = msisdnlist;
		  msisdnlist.forEach(node =>{
				if( !node) return;

				const {Proposition,PriceListId,MPP,AssetId,MSISDN,APP,SiebelProdType} = node;
				let children1 =[];


			Object.keys(node).forEach(key => {
				if(!key.startsWith('ListOf')) return;
				const section =node[key];
				if(!section || typeof section !== 'object') return;
			Object.keys(section).forEach(childkey => {
			const arr =VHAAppUtilities.toArray(section[childkey]);
			arr.forEach(it => {
				if(it && typeof it === 'object' && it.Name){
					children1.push({ ...it, type: childkey })
				}
			});

			});
		})
		if(children1.length === 0) return;

		//calculate total for this MSISDN
		const MSISDNTotal = children1.reduce((sum, c) => sum + (Number(c.RecurringCharge) || 0), 0);
		let MSISDNDiscount= children1.reduce((sumdiscount, child)=>{ let MSISDNprice=Number(child.RecurringCharge);  return MSISDNprice < 0 ? sumdiscount + MSISDNprice :sumdiscount;},0)
		let subTotal=children1.reduce((subTotal, SubT)=>{ let Subtotalprice=Number(SubT.RecurringCharge);  return Subtotalprice > 0 ? subTotal + Subtotalprice :subTotal;},0)

			Existingdiscount += MSISDNDiscount;
			  FinalSubtotal+=subTotal;
			let FormatDiscount =  Existingdiscount === 0 ? "-$0.00" : `-$${Math.abs(Existingdiscount)}`;

	  console.log(MSISDNTotal);
		grandTotal += MSISDNTotal;
		  console.log(grandTotal);
			  $("#vha-Total-bill-ext").text("$"+grandTotal);
			  $("#vha-Total-bill").text("$"+grandTotal);
			  $("#vha-ign-rec-amount-ext").text(FormatDiscount);
			  $("#vha-rec-amount").text(FormatDiscount);
			   $("#vha-subtotal-amount").text("$"+FinalSubtotal);
			  
		const $card = $(`
		   <section class = "cart-items-container" id="MSISDN-${MSISDN}"
		   data-MSISDN ="${MSISDN}"
		   data-AssetId ="${AssetId}"
		   data-PriceListId ="${PriceListId}"
		   data-Proposition ="${Proposition}"
		   data-APP ="${APP}"
		   data-MPP ="${MPP}"
		   data-SiebelProdType="${SiebelProdType}"> 

		   <div class="item-header d-flex">
			<div class="MSISDNHeader" style="display: inline-flex;">
			<span class="header-text font-weight-bold">${MSISDN}</span><div class="MSISDNStatus sGray">
			<div class="Statusimg vha-ign-forceHide"><img src="images/custom/menu-icons/green_tick_24x24.svg"></div>Unchanged
			 </div>
		    </div>
			<img src="images/custom/menu-icons/arrow_downMenu.svg" class="arrow-icon rotate">
			</div>
			<div class="sec-container" style="">
			<div id="prod-list" class="prod-list"></div>
			<div id="item-cust-sec" class="item-cust-sec row">
				<button id="item-EEF-btn-${MSISDN}" class="item-EEF-btn" data-assetid ="${AssetId}">View EEF</button>
				<button id="item-edit-btn-${MSISDN}" data-id="${MSISDN}" class="item-edit-btn">Edit</button>

			</div>
			</div>
		   </section>
			
			`);
					//on edit drop down
				  /*  <select id="opt-drop" class="opt-drop">
					<option selected="" disabled="" value=""></option>
					<option value="remove">Remove</option>
				</select> */
					         
		const $childList = $card.find('.prod-list');
		children1.forEach(c => {
			const icon =VHAAppUtilities.GetDeviceIcon(c.type) || "";
			const icontag = `<img src="${icon}" class="header-icon cart-icon mr-3"></img>`;
			const price = c.RecurringCharge < 0 ?`-$${Math.abs(c.RecurringCharge)}` : `$${c.RecurringCharge}`;
			const PlanPropositionName = (c.type === 'RatePlan' && node[Plan_child_MSISDN_prop])
			? `<div class="child-msisdn-prop"> ${node[Plan_child_MSISDN_prop]}</div>`:'';

			const chilDataAttrs ={};
			Object.keys(c).forEach(k => {
				if(k === 'type') return;
				chilDataAttrs['data-' + VHAAppUtilities.toData(k)] = VHAAppUtilities.ConvertToString(c[k]);
			});
				chilDataAttrs['data-type'] = c.type;

				const $item = $('<div>',{
					class: 'prod',
					...chilDataAttrs,
					html:`
					<div class="child-body row">
					${icontag}
					<span id="item" class="item">${VHAAppUtilities.formatName(c)}</span>
					<span id="price" class="item-list-price">${price}</span>
					</div>
					${PlanPropositionName}
					</div>
					`
				});
			
		$childList.append($item);

		});


		$app.append($card);
		//Navya: view EEF
					$('.item-EEF-btn').off('click').on('click', function () {
						var vhaAssetId = $(this).attr('data-assetid');
						SiebelApp.S_App.SetProfileAttr("vha_assetId",vhaAssetId);
						$('[aria-label="Asset Form Applet:Display EEF & MPP"]').trigger("click");
							setTimeout(function () {
							$('span.ui-dialog-title:contains("Display EEF & MPP")').parent().parent().addClass('vha-parent-eef-div'); // added by vinay kumar
							$('span.ui-dialog-title:contains("Display EEF & MPP")').addClass('vha-title-span');
							$('.vha-title-span').hide();
						}, 1000);
					});
		  $(`#item-edit-btn-${MSISDN}`).off('click').on('click', function() {
			  $("#vha-ig-msp-offer-btn").prop("disabled", true);
				$(" .VHACartbottombtns .siebui-icon-viewoffer").prop("disabled",true);
				$(" .VHACartbottombtns .siebui-icon-gotoexpressfulfilment").prop("disabled",true);
				//navya-08/01/2026-4492 start
				 window.snapshotBaselineOnEditStart(MSISDN);
				 //navya-08/01/2026-4492 end
					if(!validateHardBundle(MSISDN)){
					$('.vha-hardbundle-warning').remove();

								}
							   let sId = $(this).attr('data-id');
							   var servName = $(this).closest('.cart-items-container').find(".header-text").html();
								var ExitStatus = $(`#MSISDN-${MSISDN}`).find('.MSISDNStatus').text().trim();
			  						 $(".chevronimg").removeClass("arrow_disabled");
						            $(".siebui-button-secondary").removeClass("arrow_disabled");										
							   var sApplet = SiebelApp.S_App.GetActiveView().GetApplet('VHA Customized recommendations Applet');
							   VHAAppUtilities.ServiceStatus("Existing Service","Currently editing",sId);
							   if(sApplet){
								   SiebelApp.S_App.sMSISDN = sId;
									sApplet.GetPModel().GetRenderer().CustomRecommBuild();
									var row2 = $(".vha-ign-recm-C1-row2 .siebui-collapsible-applet-content");
									var row3=$(".vha-ign-recm-C1-row3 .vha-ign-recom-sec-header")
									if(row3.is(":visible"))  $(".vha-ign-percollapseimg").click(); 
									if(row2.is(":visible"))  $(".siebui-btn-icon-collapsed").click();
									$('#CustRecomContent').removeClass('VHAIGNDisplayNone'); // lakshmi 0611
								}
							   if($.isEmptyObject(cartJSON.bundles[0].Bundle))
							   {
								   $('#CustRecomOne').addClass("vha-ign-forceHide").removeClass("vha-ign-forceHide");
									$('#btnCancelEditPlan').attr('data-id', sId)
									$('#btnCancelEditPlan').attr('data-status', ExitStatus);
									 var propositionName = $(this).closest('.cart-items-container').attr("data-proposition");
								     var ServiceType = $(this).closest('.cart-items-container').attr("data-siebelprodtype");
								     var planName =$(`#MSISDN-${MSISDN}`).find('[data-type="RatePlan"]').attr('data-name');
									 var EditPlanDeviceName = planName +" - "+ propositionName ;
								   $('#EditPlanDeviceName').text(EditPlanDeviceName);
								   $('#EditPlanName').text(`${MSISDN}`);
								    $('#btnCancelEditPlan').off('click').on('click', function() {
										   let divId = $(this).attr('data-id');
										   let curStatus = $(this).attr('data-status');
										    $('#CustRecomOne').addClass("vha-ign-forceHide");
											VHAAppUtilities.ServiceStatus("Existing Service",curStatus,divId);
											/* lakshmi 0611 start*/
											$('#CustRecomContent').addClass('VHAIGNDisplayNone');
											$(".plan-benefits-section img").css("transform", "rotate(180deg)");
											$('.CustRecomchevron').addClass('ContentClosed');
											var HighPriority  =   (hardBundlesJson.PickAndMix).reduce((best,current) => current.SubscriptionPriority < best.SubscriptionPriority ? current : best)
											if(HighPriority!='' && HighPriority !== undefined){
												SiebelApp.S_App.sMSISDN = HighPriority.MSISDN;
												var sApplet = SiebelApp.S_App.GetActiveView().GetApplet('VHA Customized recommendations Applet');
												if(sApplet){
												sApplet.GetPModel().GetRenderer().CustomRecommBuild();
												$('#CustRecomContent').attr('data-recom', 'triggered-other');
												}
												
											}
											/* lakshmi 0611 end*/
									   });
							   }else{
								     let IsFound = "N";
							   $.each(cartJSON.bundles[0].Bundle, function(index, bundle){
								  let bundleName =bundle.BundleName;
								  let BundleCategory =bundle.BundleCategory;
							      $.each(bundle.services, function(index, service){
								   if (service.MSISDN == sId){
									     IsFound = "Y";
									   var curStatus = service.CartStatus;
									   service.CartStatus = "UpdateinProgress";
									      var activePlan = service.PlanItem.find(PI => PI.Action == "Select");
									  if(activePlan){
									   let ServiceCategory = activePlan.Category;
									   var EditPlanDeviceName = activePlan.Name +" - "+ service.PropositionName ;
										$('#EditPlanDeviceName').text(EditPlanDeviceName);
									  }
									   //expose message in left pane
									   $('#CustRecomOne').addClass("vha-ign-forceHide").removeClass("vha-ign-forceHide");
									   $('#btnCancelEditPlan').attr('data-id', sId)
									    $('#btnCancelEditPlan').attr('data-status', ExitStatus)
										

										$('#EditPlanName').text(servName);
									 //  $('#New-Service-' + itm.Id).addClass("editing");
									   $('#btnCancelEditPlan').off('click').on('click', function() {
										   let divId = $(this).attr('data-id');
										   let curStatus = $(this).attr('data-status');
										   $('.cart-container .cart-container-editing').removeClass("displaynone");
										VHAAppUtilities.ServiceStatus("Existing Service",curStatus,divId);
										 var currentBundle = cartJSON.bundles[0].Bundle.find( b => b.BundleName == bundleName && b.BundleCategory == BundleCategory)
										 if(currentBundle){
											  var CurrentService = currentBundle.services.find(s => s.MSISDN == divId);
											  if(CurrentService){
												   CurrentService.CartStatus = curStatus;
												   $('#CustRecomOne').addClass("vha-ign-forceHide");
												    /* lakshmi 0611 start*/
											$('#CustRecomContent').addClass('VHAIGNDisplayNone');
											$(".plan-benefits-section img").css("transform", "rotate(180deg)");
											$('.CustRecomchevron').addClass('ContentClosed');
											var HighPriority  =   (hardBundlesJson.PickAndMix).reduce((best,current) => current.SubscriptionPriority < best.SubscriptionPriority ? current : best)
											if(HighPriority!='' && HighPriority !== undefined){
												SiebelApp.S_App.sMSISDN = HighPriority.MSISDN;
												var sApplet = SiebelApp.S_App.GetActiveView().GetApplet('VHA Customized recommendations Applet');
												if(sApplet){
												sApplet.GetPModel().GetRenderer().CustomRecommBuild();
												$('#CustRecomContent').attr('data-recom', 'triggered-other');
												}
												
											}
											/* lakshmi 0611 end*/
												  // $('#New-Service-' + itm.Id).removeClass("editing");
												   //switch button
											  }
											   
										 }
									   });
									
									       
								    }
								  			   
							   });
							   });
								   if(IsFound == "N"){
									$('#CustRecomOne').addClass("vha-ign-forceHide").removeClass("vha-ign-forceHide");
									$('#btnCancelEditPlan').attr('data-id', sId)
									$('#btnCancelEditPlan').attr('data-status', ExitStatus);
									 var propositionName = $(this).closest('.cart-items-container').attr("data-proposition");
								     var ServiceType = $(this).closest('.cart-items-container').attr("data-siebelprodtype");
								     var planName =$(`#MSISDN-${MSISDN}`).find('[data-type="RatePlan"]').attr('data-name');
									 var EditPlanDeviceName = planName +" - "+ propositionName ;
								   $('#EditPlanDeviceName').text(EditPlanDeviceName);
								   $('#EditPlanName').text(`${MSISDN}`);
								    $('#btnCancelEditPlan').off('click').on('click', function() {
										   let divId = $(this).attr('data-id');
										   let curStatus = $(this).attr('data-status');
											VHAAppUtilities.ServiceStatus("Existing Service",curStatus,divId);
										    $('#CustRecomOne').addClass("vha-ign-forceHide");
											/* lakshmi 0611 start*/
											$('#CustRecomContent').addClass('VHAIGNDisplayNone');
											$(".plan-benefits-section img").css("transform", "rotate(180deg)");
											$('.CustRecomchevron').addClass('ContentClosed');
											var HighPriority  =   (hardBundlesJson.PickAndMix).reduce((best,current) => current.SubscriptionPriority < best.SubscriptionPriority ? current : best)
											if(HighPriority!='' && HighPriority !== undefined){
												SiebelApp.S_App.sMSISDN = HighPriority.MSISDN;
												var sApplet = SiebelApp.S_App.GetActiveView().GetApplet('VHA Customized recommendations Applet');
												if(sApplet){
												sApplet.GetPModel().GetRenderer().CustomRecommBuild();
												$('#CustRecomContent').attr('data-recom', 'triggered-other');
												}
												
											}
											/* lakshmi 0611 end*/
									   });
								   }
							 }
							});
						

		
	});

	}
    VHA_Customer_cart_and_details_AppletPR.prototype.EndLife = function () {
     // EndLife is where we perform any required cleanup.
     // Add code here that should happen before default processing
     SiebelAppFacade.VHA_Customer_cart_and_details_AppletPR.superclass.EndLife.apply(this, arguments);
     // Add code here that should happen after default processing
    }

    return VHA_Customer_cart_and_details_AppletPR;
   }()
  );
  return "SiebelAppFacade.VHA_Customer_cart_and_details_AppletPR";
 })
}
