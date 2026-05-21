if (typeof VHASoftRecommendationTemplate === "undefined") {
	var VHASoftRecommendationTemplate = {};
	let origPriceFinal  = 0;
		let discPriceFinal = 0
	function createPerRecommendationsDynamicHTML(pageClass) { /*17JUL*/
		// Find the existing container where recommendations should be appended
		origPriceFinal  = 0;
		discPriceFinal = 0;

		const page = document.querySelector(`.${pageClass}`);
		const recomContainer = page.querySelector(".vha-ign-recm-C1-row3");
		if (!recomContainer) {
			console.error("Container for Personalised recommendations not found!");
			return;
		}

		// Recommendation Section
		const section = document.createElement("div");
		section.className = "vha-ign-recom-section";


		// Recommendation Header
		const sectionHeader = document.createElement("div");
		sectionHeader.className = "vha-ign-recom-sec-header";
		
		const bundleHeader = document.createElement("div");
		bundleHeader.className = "vha-ign-recom-bun-header";

		const bundleDynamic = document.createElement("button");
		bundleDynamic.className = "vha-ign-recom-bun-dynamic active";
		bundleDynamic.textContent = "Dynamic bundles";
		
		const bundleOther = document.createElement("button");
		bundleOther.className = "vha-ign-recom-bun-other";
		bundleOther.textContent = "Other bundles";
		
		bundleHeader.appendChild(bundleDynamic);
		bundleHeader.appendChild(bundleOther);
		sectionHeader.appendChild(bundleHeader);
		//section.appendChild(sectionHeader);

		// Subheader
		let softBundleLength = hardBundlesJson.SoftBundles.length;
		const topsectionsubHeader = document.createElement("div");
		topsectionsubHeader.className = "vha-ign-recom-sub-border"+(softBundleLength < 1? " NoSoftBundle": "");
		section.appendChild(topsectionsubHeader);
		const sNoSoftBundleTxt = document.createElement("div");
		sNoSoftBundleTxt.className = "vha-ign-no-soft-text";
		sNoSoftBundleTxt.textContent = "No recommendations available. We couldn't find any recommendations for this customer in this section based on the selections.";
		section.appendChild(sNoSoftBundleTxt);
		const totalpriceHeader = document.createElement("div");
		totalpriceHeader.className = "vha-ign-recom-price-header";
		topsectionsubHeader.appendChild(totalpriceHeader);
		
		const subHeader = document.createElement("div");
		subHeader.className = "vha-ign-recom-subheader";
		subHeader.textContent = "Starting pitch";
		totalpriceHeader.appendChild(subHeader);
		
		
		
		
		/* Bundle issue start*/
		
		
		const price = document.createElement("div");
		price.className = "vha-ign-recom-price";
		/* Bundle issue end*/

		
		const softGroupedByParent = groupByParentRank(hardBundlesJson.SoftBundles);
		Object.entries(softGroupedByParent).forEach(([parentRank, bundles]) => {

			
			
			const itemHeader = document.createElement("div");
		itemHeader.className = "vha-ign-recom-item-header";
		topsectionsubHeader.appendChild(itemHeader);
			const itemDiv = document.createElement("div");
			itemDiv.className = "vha-ign-recom-item";
			const softByMSISDN = groupByMSISDN(bundles);
			const itemDetailsDiv = document.createElement("div");
			itemDetailsDiv.className = "vha-ign-recom-item-details";
			const detailsSection = `
				<div class="vha-ign-tile-section vha-ign-details-section softBundleWidth">
					${Object.entries(softByMSISDN).map(([msisdn, listMsisdn], msisdnIdx, msisdnArr) => {
						
						const byRank = groupByRank(listMsisdn);
		 
						return `
							<div class="vha-ign-msisdn-group" data-msisdn="${(!msisdn || msisdn.toLowerCase() === "unknown") ? "New Service" : msisdn}">
								<div class = "vha-ign-msisdn">${(!msisdn || msisdn.toLowerCase() === "unknown") ? "New Service" : msisdn}</div>
								${Object.entries(byRank).map(([rank, listRank], rankIdx, rankArr) => `
									<div class="vha-ign-rank-group">
										${listRank.map(b => 		  
										`
										    <div class = "vha-ign-other-label">${renderBundleLabelsSoft(b)}</div>
                                            <div class="vha-ign-bundlesoft-details-section">
                                                <div class="vha-ign-bundle-details left">
                                                    ${renderBundleDetailsSoft(b, "Soft")}
                                                </div>
                                                <div class="vha-ign-bundle-details right">
                                                    <div class="vha-ign-tile-section vha-ign-action-section">
													
                                                        <button class = "other-select" id = "other-select" data-rank = "${b.Rank}" data-name="${b.BundleName}" data-id = "BPRank${bundles[0].BundleParentRank}" data-product-id = "${renderSoftProductId(b)}" data-cat = "${b.Category}" data-sam-id = "${b.SAM_Product_ID}">Select</button>
                                                        <button class = "other-NI" id = "other-NI" data-rank = "${b.Rank}" data-name="${b.BundleName}" data-id = "BPRank${bundles[0].BundleParentRank}" data-product-id = "${renderSoftProductId(b)}" data-cat = "${b.Category}" data-sam-id = "${b.SAM_Product_ID}">Not interested</button>
                                                        </div>
                                                    </div>
                                            </div>
										`).join("")}
									</div>
									${rankIdx < rankArr.length - 1 ? `<hr class="rank-divider">` : ""}
								`).join("")}
							</div>
							${msisdnIdx < msisdnArr.length - 1 ? `<hr class="msisdn-divider">` : ""}
						`;
					}).join("")}
				</div>
			`;
			const serType = document.createElement("div");
			serType.className = "vha-ign-recom-sertype";
			
			itemDiv.innerHTML=detailsSection;
			let ParentRank = bundles[0].BundleParentRank;
			itemDiv.setAttribute("data-id", "BPRank"+ParentRank);
			itemHeader.appendChild(itemDiv);
			//$(itemHeader)[0].appendChild(itemDiv);
		});
		if(softBundleLength < 1){
			
		}
		if(!isNaN(discPriceFinal)){
			discPriceFinal = parseFloat(discPriceFinal).toFixed(2);
		}
		if(!isNaN(origPriceFinal)){
			origPriceFinal = parseFloat(origPriceFinal).toFixed(2);
		}
		/* Bundle issue start*/
		//Preety-06/01/2026-4493
		if(origPriceFinal == discPriceFinal){
		price.innerHTML = '<div>Bundle total</div><div class = "totdiscPrice"><span class="doller">$ </span>'+discPriceFinal+'</div><div class = "rightSidePriceCol"><div>per month</div></div>';
		}else{
			price.innerHTML = '<div>Bundle total</div><div class = "totdiscPrice"><span class="doller">$ </span>'+discPriceFinal+'</div><div class = "rightSidePriceCol"><div class = "totorigPrice">$'+origPriceFinal+'</div><div>per month</div></div>';
		}
		//End-Preety-06/01/2026-4493
		totalpriceHeader.appendChild(price);
		// origPriceFinal  = 0;
		// discPriceFinal = 0;
		/* bundle issue end*//*Commented above line need to check with Lakshmi*/

		// Select All Button
        const selectBtnDiv= document.createElement("div");
        selectBtnDiv.className ='vha-ign-recom-btn-section';
		const selectAllDiv = document.createElement("div");
		selectAllDiv.className = "vha-ign-recom-select-all-soft vha-ign-action-section";

		const selectAllButton = document.createElement("button");
		selectAllButton.textContent = "Select all";
        const NselectAllDiv = document.createElement("div");
		NselectAllDiv.className = "vha-ign-recom-Nselect-all-soft vha-ign-action-section";

		const NselectAllButton = document.createElement("button");
		NselectAllButton.textContent = "Not interested in all";

        const selectPriDiv= document.createElement("div");
        selectPriDiv.className ='vha-ign-recom-pri-section';

        const selectPritxt= document.createElement("div");
        selectPritxt.className ='selectTxt';
        selectPritxt.textContent = 'Selected total';
		
		const selectamountDollar= document.createElement("div");
        selectamountDollar.className ='selectAmtDollar';
        selectamountDollar.textContent = '$';
		
        const selectamount= document.createElement("div");
        selectamount.className ='selectAmt';
        selectamount.textContent = '0';
		
		

        const selectDur= document.createElement("div");
        selectDur.className ='selectDur';
        selectDur.textContent = 'per month';


        selectPriDiv.appendChild(selectPritxt);
		selectPriDiv.appendChild(selectamountDollar);
        selectPriDiv.appendChild(selectamount);
        selectPriDiv.appendChild(selectDur);
		selectAllDiv.appendChild(selectAllButton);
        NselectAllDiv.appendChild(NselectAllButton);
        selectBtnDiv.appendChild(selectAllDiv);
        selectBtnDiv.appendChild(NselectAllDiv)
		topsectionsubHeader.appendChild(selectBtnDiv);
        topsectionsubHeader.appendChild(selectPriDiv);
		recomContainer.appendChild(sectionHeader);
		recomContainer.appendChild(section);
		// Stock Check - Get Product Ids of each Tile Category wise
		const sCatProductIds = getSoftTileProductIds();
		for (const [cat, ids] of Object.entries(sCatProductIds)) {
		  window[`${cat}Ids`] = ids;
		  callStockCheckWorkflow(cat, ids);
		}
		
	}
	function renderSoftProductId(b){
		let hardBund = b.SoftBundleSKUs;
			  if (!Array.isArray(hardBund)) {
				  hardBund = [hardBund];
			  }
			  return (hardBund[0]?.SKU === undefined ? "NA" : hardBund[0]?.SKU);
	}
	function renderBundleLabelsSoft(b){
		let payTerm = b.ValidPaymentTerm;
		let terms = payTerm.split(",").map(Number);
		let maxTerm = Math.max(...terms);
		const origPrice = parseFloat(b.SSJ_Price || "0");
						const discPrice = Math.max(0,parseFloat(b.SSJ_Price || 0) - parseFloat(b.Discount_RewardValue || 0)).toFixed(2)
						/* Bundle issue start*/
						if(!isNaN(origPrice)){
						origPriceFinal = origPriceFinal + origPrice;
						}
						if(!isNaN(discPrice)){
						discPriceFinal = Number(discPriceFinal) + Number(discPrice);
						}
		if ((b.Category === "Voice" || b.Category === "MBB") && b.SubCategory === "Plan") 
		{
			//Preety-06/01/2026-4493
		var orignPrice = parseFloat(b.SSJ_Price || 0).toFixed(2);
			var disPrice = Math.max(0,parseFloat(b.SSJ_Price || 0) - parseFloat(b.Discount_RewardValue || 0)).toFixed(2);
			if(orignPrice == disPrice){
			var priceSection = `
					<span class = "vha-ign-sec-disc-price">$${disPrice} </span>
					<span>per month</span>`;
			}else{
				var priceSection = `
					<span class = "vha-ign-sec-orig-price a0">$${orignPrice} </span>
					<span class = "vha-ign-sec-disc-price">$${disPrice} </span>
					<span>per month</span>`;
			}
   //End-Preety-06/01/2026-4493
			return `
			 <div class="vha-ign-bundle-softHead">	
			  <div class="vha-ign-bundle-col">
				<div class="value vha-ign-equip-label" data-rank = "${b.Rank}">
				  ${b.Label || "Unknown"}
				  <span class="divider"></span>
				  ${(b.SSJ_Data_Entitlement) || "0GB"}
				</div>
			  </div>
			  <div class = "vha-ign-bundle-col"> 
				<div>						  
					${priceSection}
				</div>
			  </div>
			  </div>
			`;
		  }
		  if((b.Category === "NBN" || 
		    b.Category === "Fixed Wireless" || b.Category === "Vision" || b.Category === "Opticomm" || b.Category === "Modem") && b.SubCategory === "Plan") 
		  {
			  //Preety-06/01/2026-4493
	  var orignPrice = parseFloat(b.SSJ_Price || 0).toFixed(2);
			var disPrice = Math.max(0,parseFloat(b.SSJ_Price || 0) - parseFloat(b.Discount_RewardValue || 0)).toFixed(2);
			if(orignPrice == disPrice){
			var priceSection = `
					<span class = "vha-ign-sec-disc-price">$${disPrice} </span>
					<span>per month</span>`;
			}else{
				var priceSection = `
					<span class = "vha-ign-sec-orig-price a1">$${orignPrice} </span>
					<span class = "vha-ign-sec-disc-price">$${disPrice} </span>
					<span>per month</span>`;
			}
			//End-Preety-06/01/2026-4493
			return `
			<div class="vha-ign-bundle-softHead">	
			  <div class="vha-ign-bundle-col">
				<div class="value vha-ign-equip-label" data-rank = "${b.Rank}">
				  ${b.Label || "Unknown"}
				  <span class="divider"></span>
				  ${(b.SSJ_Download_Speed) || "00Mbps"}
				</div>
			  </div>
			  <div class = "vha-ign-bundle-col">
				<div>						  
					${priceSection}
				</div>
			  </div>
			  </div>
			  <div class = "vha-ign-bundle-row">
				<p>Typically evening speeds (7pm-11pm)</p>
			  </div>
			`;
		  }
		  if ((b.Category === "Handset" || b.Category === "Tablet" || b.Category === "Fixed Wireless" || 
		      b.Category === "NBN" || b.Category === "Vision" || b.Category === "Opticomm" || 
			  b.Category === "Modem" || b.Category === "Accessory" || b.Category === "Wearable") && b.SubCategory === "Equipment") 
		  {
			  let hardBundles = b.SoftBundleSKUs;
			  if (!Array.isArray(hardBundles)) {
				  hardBundles = [hardBundles];
			  }
			  const origPrice = parseFloat(hardBundles[0]?.SSJ_Price || "0").toFixed(2);
						const discPrice = Math.max(0,parseFloat(hardBundles[0]?.SSJ_Price || 0) - parseFloat(b.Discount_RewardValue || 0)).toFixed(2)
						/* Bundle issue start*/
						if(!isNaN(origPrice)){
						origPriceFinal = Number(origPriceFinal) + Number(origPrice);
						}
						if(!isNaN(discPrice)){
						discPriceFinal = Number(discPriceFinal) + Number(discPrice);
						}
						//Preety-06/01/2026-4493
	   var orignPrice = parseFloat(hardBundles[0]?.SSJ_Price || 0).toFixed(2);
			var disPrice = Math.max(0,parseFloat(hardBundles[0]?.SSJ_Price || 0) - parseFloat(b.Discount_RewardValue || 0)).toFixed(2);
			if(orignPrice == disPrice){
			var priceSection = `
					<span class = "vha-ign-sec-disc-price">$${disPrice} </span>
					<span>per month</span>`;
			}else{
				var priceSection = `
					<span class = "vha-ign-sec-orig-price a2">$${orignPrice} </span>
					<span class = "vha-ign-sec-disc-price">$${disPrice} </span>
					<span>per month</span>`;
			}	
//End-Preety-06/01/2026-4493			
			return `
			<div class="vha-ign-bundle-softHead">
			  <div class="vha-ign-bundle-col" data-product-id = "${hardBundles[0]?.SKU}" data-cat = "${b.Category}">
				<div class="value vha-ign-equip-label" data-rank = "${b.Rank}">${b.Label || "N/A"}</div>
				<div class = "vha-ign-bundle-row">
				<div class="vha-scj-stock" style="display: none;">
					<div class = "vha-ign-img-stat">
						<span class="stock-check-success" style="display: none;"></span>
						<span class="stock-check-NO" style="display: none;"></span>
						<span class="stock-check-LS" style="display: none;"></span>
						<span class="vha-scj-stock-status" style="display: none;">
						</span>
					</div>
					<div class = "vha-ign-stat-msg">
						<div class = "vha-ign-NO-msg" style="display: none;">Please select another colour/storage option</div>
						<div class = "vha-ign-BO-msg" style="display: none;"><span>Device will ship from</span><span class = "vha-ign-rep-date"></span></div>
					</div>
				</div>
			  </div>
			  </div>

			  
			  <div class = "vha-ign-bundle-col"> 
				<div class="vha-ign-bund-dev-pri">
					${priceSection}
				</div>
				<div class = "vha-ign-totalcost-soft">
					<span class = "min-cost">$${(hardBundles[0]?.TotalPrice + " ") || "$0.00"}</span>
					<span>min. cost over</span>
					<span class = "months">${(maxTerm + " " +"months") || "0"}</span>
				</div>
			  </div>
			  </div>
			`;
		  }
		  if (b.Category === "Mobile Add Ons" || b.Category === "Home Internet Add Ons" || b.Category === "Device Add Ons") {
//Preety-06/01/2026-4493
var orignPrice = parseFloat(b.SSJ_Price || 0).toFixed(2);
			var disPrice = Math.max(0,parseFloat(b.SSJ_Price || 0) - parseFloat(b.Discount_RewardValue || 0)).toFixed(2);
			if(orignPrice == disPrice){
			var priceSection = `
					<span class = "vha-ign-sec-disc-price">$${disPrice} </span>
					<span>per month</span>`;
			}else{
				var priceSection = `
					<span class = "vha-ign-sec-orig-price a3">$${orignPrice} </span>
					<span class = "vha-ign-sec-disc-price">$${disPrice} </span>
					<span>per month</span>`;
			}
			//End-Preety-06/01/2026-4493
			return `
			<div class="vha-ign-bundle-softHead">
			  <div class="vha-ign-bundle-col">
				<div class="value vha-ign-equip-label" data-rank = "${b.Rank}">${b.Label || "N/A"}</div>
			  </div>
			  <div class = "vha-ign-bundle-col"> 
				<div>						  
					${priceSection}
				</div>
			  </div>
			  </div>
			`;
		  }
		  return `
			<div class="vha-ign-bundle-row">
			</div>
		  `;
	}
	function renderBundleDetailsSoft(b) {
		if ((b.Category === "Voice" || b.Category === "MBB") && b.SubCategory === "Plan") 
		{
		  return `
			<div class="row">
				<div class="label">Plan Contract Term</div>
				<div class="value">${b.SSJ_Contract_Type || ""}</div>
			</div>
			<div class="row">
				<div class="label">National Calls</div>
				<div class="value">${b.SSJ_National_Call || ""}</div>
			</div>
			<div class="row">
				<div class="label">National SMS</div>
				<div class="value">${b.SSJ_National_SMS || ""}</div>
			</div>
			<div class="row">
				<div class="label">IDD Zone 1</div>
				<div class="value">${b.SSJ_IDD_Zone_1 || ""}</div>
			</div>
			<div class="row">
				<div class="label">IDD Zone 2</div>
				<div class="value">${b.SSJ_IDD_Zone_2 || ""}</div>
			</div>
		  `;
	    }
		if((b.Category === "Handset" || b.Category === "Tablet") && b.SubCategory === "Equipment")
		{
		  return `
			<div class="dropdownrow">
				<div class="label">Storage</div>
				<div class="value">
					
						${renderDrpdwnDetailsSoft(b, "deviceStorage")}
					
				</div>
			</div>
			<div class="dropdownrow">
				<div class="label">Colour</div>
				<div class="value">
					
						${renderDrpdwnDetailsSoft(b, "deviceColour")}
					
				</div>
			</div>
		  `;
	    }
		if(b.Category === "Wearable" || b.Category === "Accessory")
		{
		  return `
			<div class="dropdownrow">
				<div class="label">Colour</div>
				<div class="value">
					
						${renderDrpdwnDetailsSoft(b, "wearColour")}
					
				</div>
			</div>
			<div class="dropdownrow">
				<div class="label">Case size</div>
				<div class="value">
					
						${renderDrpdwnDetailsSoft(b, "wearCaseSize")}
					
				</div>
			</div>
			<div class="dropdownrow">
				<div class="label">Band</div>
				<div class="value">
					
						${renderDrpdwnDetailsSoft(b, "wearBand")}
					
				</div>
			</div>
			<div class="dropdownrow">
				<div class="label">Band size</div>
				<div class="value">
					
						${renderDrpdwnDetailsSoft(b, "wearBandSize")}
					
				</div>
			</div>
			`;
	    } 
		if(b.Category === "AccessoryDummy")//replaced dummy as accessaory section is not needed
		{
		  return `
			<div class="dropdownrow">
				<div class="label">Payment Term</div>
				<div class="value">
					<select class="devicedrpdwn" id = "paymentTerm">
						${renderDrpdwnDetailsSoft(b, "paymentTerm")}
					</select>
				</div>
			</div>
		  `;
		}
		if((b.Category === "NBN" || 
		    b.Category === "Fixed Wireless" || b.Category === "Vision" || b.Category === "Opticomm") && b.SubCategory === "Plan")
		{
		  return `
		  <div class="row noIcon">
			<div class="value plan-info-value">Typical evening speeds (7pm-11pm)</div>
		</div>
			<div class="row">
				<div class="label">Download</div>
				<div class="value">${(b.SSJ_Download_Speed) || "0Mbps"}</div>
			</div>
			<div class="row">
				<div class="label">Upload</div>
				<div class="value">${(b.SSJ_Upload_Speed) || "0Mbps"}</div>
			</div>
		  `;
	    }
		return `
		    <p></p>
		`;
	}
function countSelectedInBundle(bundleId)
{
    const softbundle = document.querySelector(`.bundle[data-bundle-name="${bundleId}"]`);
    if(!softbundle)return;
    return softbundle.querySelectorAll(".vha-ign-recom-sub-border .other-NI.not-interested,.vha-ign-recom-sub-border .other-select.selected").length;
 }
	function buildSoftCartJSON(tile,bandleName, SoftBundles, sTileSelect, ItemId,ItemSelect,ProdSAMId) {
		/*const tileId = tile.getAttribute("data-id");
		const rank = tileId.slice(-1);*/
		if (!Array.isArray(SoftBundles)) {
			SoftBundles = [SoftBundles];
		}
		//const selectedBundles = SoftBundles.filter(b => String(b.BundleName) === bandleName && b.SAM_Product_ID == ProdSAMId);
//Modified above condition to check devices records
	   const selectedBundles= SoftBundles.filter(function (SBundle ){
		   var bundleMatch = (String(SBundle.BundleName) === bandleName);
		   var samIdMatch = (SBundle.SAM_Product_ID == ProdSAMId);
		   var ItemIdMatch = (SBundle.AssociatedProductIDs.split(",").includes(ItemId));
			if(ProdSAMId == "")
			{
				return bundleMatch && ItemIdMatch;
			}else{
				return bundleMatch && samIdMatch;
			}
	   });   
		//const cartJSON = { bundles: [] };
	 
		selectedBundles.forEach(bundle => {
			cartJSON.bundles[0].InteractionId = bundle.InteractionID;
			let existBundleJson;
			let newBundle = {
				"Bundle" : [{
					"BundleId": bundle.BundleParentRank,
					"BundleName": bundle.BundleName || "",
					"BundleSelection": sTileSelect,
					"BundleCategory": bundle.BundleCategory,
					"services": []
				}]
			};
			var hb = newBundle.Bundle;
			existBundleJson = cartJSON?.bundles[0]?.Bundle || [];
			let existingBundle = existBundleJson?.find(b => b.BundleName == hb[0].BundleName && b.BundleCategory == hb[0].BundleCategory);
				
			if ((sTileSelect == "Not Interested All") && !existingBundle) {
				let noServicesBundle = {
					...newBundle,
					Bundle: [{
						...newBundle.Bundle[0],
						services: []  // explicitly empty
					}]
				};
		 
				if (cartJSON.bundles.length === 0) {
					cartJSON.bundles.push(noServicesBundle);
				} else {
					cartJSON.bundles[0].Bundle.push(noServicesBundle.Bundle[0]);
				}
		 
				return; // stop here for Not Interested
			}
			if (sTileSelect === "Select All" || sTileSelect === "Mix") {
				
				let Services = hb?.services || [];
				let service = Services.find(s => s.MSISDN === bundle.MSISDN);
				 
				if (!service) {
					service = createBaseService(bundle);
					Services.push(service);
				}
				
				var itemType = mapCategoryToItem(bundle.Category, bundle.SubCategory); 
				    var softBundleSKUs = bundle?.SoftBundleSKUs;
					if(!Array.isArray(softBundleSKUs))
						softBundleSKUs = [softBundleSKUs];
					const builtItem = createService(tile, itemType, bundle, softBundleSKUs?.[0]);
					builtItem.Rank = bundle.Rank; // attach rank for distinction
					builtItem.Action =ItemSelect;
					// avoid duplicates
					if (!service[itemType].some(i => i.Rank === builtItem.Rank)) {
						service[itemType].push(builtItem);
					}
					 
					// === Add bundle only once into cartJSON ===
					let existingBundle = existBundleJson?.find(b => b.BundleName == hb[0].BundleName && b.BundleCategory == hb[0].BundleCategory);
					
					if (existingBundle) 
					{
						let existingBundleService = existingBundle.services.find(b =>
							(b && b.MSISDN === service.MSISDN)
						);
						if(existingBundleService)
						{
							
							existingBundleService[itemType].push(...service[itemType]);
							
						}
						else
							existingBundle.services.push(...Services);
					}
					else{
						newBundle.Bundle[0].services.push(...Services);
						//if(!(cartJSON.bundles.length))
							cartJSON.bundles[0].Bundle = cartJSON.bundles[0].Bundle || [];
							cartJSON.bundles[0].Bundle.push(...hb);
						//else	
							//cartJSON.bundles[0].Bundle.push(...hb);
					}
				
			}
			updateJsonSoftOffers(hardBundlesJson.SoftBundleOffers,bundle.Discount_SAMID,bundle.BundleName);
		});
	 
		return cartJSON;
	}

function updateJsonSoftOffers(hardBundleOffers,Discount_SAMID,BundleName)
	{
		hardBundleOffers.forEach(offer => {
			
		  cartJSON.bundles[0].Bundle.forEach(bundle => {
			  if(bundle.BundleName == BundleName && bundle.BundleCategory== "SoftBundle"){
			bundle.services.forEach(service => {
			   if (((service.MSISDN == "New Service" && offer.MSISDN == "" ) || (service.MSISDN === offer.MSISDN)) &&  Discount_SAMID == offer.SAM_Product_ID 
				   && bundle.BundleName == offer.BundleName) {								  
				service.offers = service.offers || []; // ensure offers array exists
				let payTerm = offer.ValidPaymentTerm;
				let terms = payTerm.split(",").map(Number);
				let maxTerm = Math.max(...terms);
				let filteredOffer = {
					Category: offer.Category,
					OfferName: offer.Discount_ProductName,
					DataGB: offer.Data_Allowance_National_GB,
					InteractionID: offer.InteractionID,
					IsDisplayOffer: offer.IsDisplayOffer,
					Label: offer.Label,
					RewardTerm: offer.RewardTerm,
					RewardValue: offer.RewardValue,
					Product_ID: offer.SAM_Product_ID,
					SubCategory: offer.SubCategory,
					Term: maxTerm,
					ItmBundleName:  offer.BundleName
				  };
				service.offers.push(filteredOffer);
			  }
			});
		}
		  });
		}); 
	}
function removeItemFromCartJSON(cartJSON, bundleName, Prod_sam_id, productId, category,BundleCategory)
{
    const bundleIndex = cartJSON.bundles[0].Bundle.findIndex(b=> b.BundleName==bundleName && b.BundleCategory== BundleCategory);
    if(bundleIndex === -1) return cartJSON; //bundle missing

    const bundle = cartJSON.bundles[0].Bundle[bundleIndex];
	const service = bundle.services && bundle.services[0];
	if(!service)return cartJSON;
	const itemsArray =["AccItem","AddonItem","DeviceItem","PlanItem","SDItem"];
    //remove item
	let removedItemDiscount = null;
	for(const keys of itemsArray){
		if(Array.isArray(service[keys])){
			
			if(productId != null && productId != "undefined" && productId != "NA"){
           
                let serviceIndex = service[keys].findIndex(item1 => item1.Item_Code == productId);
				if(serviceIndex !== -1){
					removedItemDiscount = service[keys][serviceIndex].OfferName || null;
					service[keys].splice(serviceIndex,1);
					break;
				}
            }
			else{
               let serviceIndex = service[keys].findIndex(item2 => item2.SAMProductID == Prod_sam_id);
				if(serviceIndex !== -1){
					removedItemDiscount = service[keys][serviceIndex].OfferName || null;
					service[keys].splice(serviceIndex,1);
					break;
				}
            }
		}
		
	}
if(removedItemDiscount && Array.isArray(service.offers)){
			service.offers = service.offers.filter(offer =>  offer.OfferName !== removedItemDiscount)
		};
    //check for empty service
    const hasItems = bundle.services.some(service => Object.values(service).some( 
        value => Array.isArray(value) && value.length > 0
    )
  );
	//remove if service is empty
  if(!hasItems){
    cartJSON.bundles[0].Bundle.splice(bundleIndex,1);
  }
}
	function renderDrpdwnDetailsSoft(b, dropdwncase)
	{
		// Map dropdwncase to actual key in JSON
		  let key = "";
		  switch (dropdwncase) {
			case "deviceStorage": key = "Storage"; break;
			case "deviceColour":  key = "Color"; break;
			case "wearColour":    key = "Color"; break;
			case "wearCaseSize":  key = "CaseSize"; break;
			case "wearBand":      key = "Band"; break;
			case "wearBandSize":  key = "BandSize"; break;
			case "paymentTerm":  key = "PaymentTerm"; break;
			default: return "";
		  }
		  if(key === "PaymentTerm")
		  {
			  const data = b.ValidPaymentTerm;
 
			  terms = data
				.split(",")
				.map(v => parseInt(v.trim()))
				.sort((a, b) => b - a);
			
			  let options = terms
				   .map(term => `<option value="${term}">${term}</option>`)
				   .join("");
				   
			  return options;
			   
		  }
		  else
		  {
			  // Collect unique value → sku pairs
			  let softBundleList = b.SoftBundleSKUs;
			  const uniqueMap = new Map();
				// If it's a single object, wrap it in an array
				if (!Array.isArray(softBundleList)) {
					softBundleList = [softBundleList];
				}
				 
				softBundleList?.forEach(item => {
				  let val = item[key];
				  if (val && !uniqueMap.has(val)) {
					uniqueMap.set(val, item.SKU);
				  }
				});
	 
			  
			  /*const uniqueMap = new Map();
			  b.HardBundleSKUs?.forEach(item => {
				let val = item[key];
				if (val && !uniqueMap.has(val)) {
				  uniqueMap.set(val, item.SKU);
				}
			  });*/
			 
			  // Convert to <option> strings
			  const optionsHTML = [...uniqueMap.entries()]
                        .map(([val, sku]) => `<option data-sku="${sku}" value="${val}">${val}</option>`)
                        .join("");
						return `<select class="devicedrpdwn${(uniqueMap.size == 1)? " readonly": ""}" id = "${dropdwncase}">${optionsHTML}</select>`
		  }
	}
	function handleSoftTermDropdownChange(dropdownElement, event) {
		const selectedOption = dropdownElement.options[dropdownElement.selectedIndex];
		const selectedTerm = selectedOption?.getAttribute('value');
		if (!selectedTerm) return;
	 
		// STEP 1: Find the tile (whole card)
		const tileElement = dropdownElement.closest('.vha-ign-recom-item');
		if (!tileElement) return;
	 
		// STEP 2: Find the current section (Tablet / Wearable / Device)
		const sectionElement = dropdownElement.closest('.vha-ign-rank-group');
		if (!sectionElement) return;
	 
		// STEP 3: Collect identifiers
		//const productId = sectionElement.querySelector('.vha-ign-bundle-row')?.getAttribute('data-product-id');
		const dataId = tileElement.getAttribute('data-id');   // e.g., BPRank1
		const dataRank = sectionElement.querySelector('.vha-ign-equip-label')?.getAttribute('data-rank');
		const bundleParentRank = dataId.match(/\d+$/)[0];  // Extract last digit
	 
		// STEP 4: Match SKU from data (only inside this section)
		const matched1 = hardBundlesJson.SoftBundles.find(item =>
			item.BundleParentRank === bundleParentRank &&
			item.Rank === dataRank
		);
		 
		if (!matched1) {
		  console.warn("No SoftBundle matched for rank:", bundleParentRank, "and dataRank:", dataRank);
		  return; // exit early, nothing to do
		}
		
		// ✅ Apply only inside this section (Tablet OR Device OR Wearable)
		const category = matched1.Category;
		if(category === "Handset" || category === "Tablet" || category === "Wearable" || category === "Accessory")
		{
			const payTerm = sectionElement.querySelector('#paymentTerm');
			if (payTerm)
			{
				payTerm.value = selectedTerm;
				payTerm.classList.add("selected");
			}

		}
		var TotalPrice = sectionElement.querySelector('.vha-ign-totalcost-soft .min-cost').textContent;
		TotalPrice = TotalPrice.replace('$',"");
		var OrigPrice = parseFloat(TotalPrice/selectedTerm).toFixed(2);
		sectionElement.querySelector('.vha-ign-sec-orig-price').textContent = `$${OrigPrice}`;
 
		const rewardValue = matched1.Discount_RewardValue || 0;
		const discountedPrice = OrigPrice - parseFloat(rewardValue || 0);
		if(discountedPrice < 0)
			discountedPrice = 0.00;
		
		sectionElement.querySelector('.vha-ign-sec-disc-price').textContent = `$${discountedPrice.toFixed(2)}`;
		sectionElement.querySelector('.months').textContent = `${selectedTerm}`+ " " +"months";
	}
	function handleSoftDropdownChange(dropdownElement, event) {
	
		const selectedOption = dropdownElement.options[dropdownElement.selectedIndex];
		const selectedSKU = selectedOption?.getAttribute('data-sku');
		if (!selectedSKU) return;
	 
		// STEP 1: Find the tile (whole card)
		const tileElement = dropdownElement.closest('.vha-ign-recom-item');
		if (!tileElement) return;
	 
		// STEP 2: Find the current section (Tablet / Wearable / Device)
		const sectionElement = dropdownElement.closest('.vha-ign-rank-group');
		if (!sectionElement) return;
	 
		// STEP 3: Collect identifiers
		//const productId = sectionElement.querySelector('.vha-ign-bundle-row')?.getAttribute('data-product-id');
		const dataId = tileElement.getAttribute('data-id');   // e.g., BPRank1
		const dataRank = sectionElement.querySelector('.vha-ign-equip-label')?.getAttribute('data-rank');
		const bundleParentRank = dataId.match(/\d+$/)[0];  // Extract last digit
	 
		// STEP 4: Match SKU from data (only inside this section)
		const matched1 = hardBundlesJson.SoftBundles.find(item =>
			item.BundleParentRank === bundleParentRank &&
			item.Rank === dataRank
		);
		 
		if (!matched1) {
		  console.warn("No SoftBundle matched for rank:", bundleParentRank, "and dataRank:", dataRank);
		  return; // exit early, nothing to do
		}
		
		let matched = null;
 
		if (Array.isArray(matched1.SoftBundleSKUs)) {
		  matched = matched1.SoftBundleSKUs.find(item => item.SKU === selectedSKU);
		} else if (matched1.SoftBundleSKUs) {
		  // If it's a single object, wrap into array
		  matched = (matched1.SoftBundleSKUs.SKU === selectedSKU) ? matched1.SoftBundleSKUs : null;
		}
	 
		if (matched) {
			// ✅ Apply only inside this section (Tablet OR Device OR Wearable)
			const category = matched1.Category;
			if(category === "Handset" || category === "Tablet")
			{
				if (matched.Color) {
					const colorDropdown = sectionElement.querySelector('#deviceColour');
					if (colorDropdown)
					{
						colorDropdown.value = matched.Color;
						colorDropdown.classList.add("selected");
					}
				}
				if (matched.Storage) {
					const storageDropdown = sectionElement.querySelector('#deviceStorage');
					if (storageDropdown) 
					{	
						storageDropdown.value = matched.Storage;
						storageDropdown.classList.add("selected");
					}
				}
			}
			if(category === "Wearable")
			{
				if (matched.Color) {
					const sColorDropdown = sectionElement.querySelector('#wearColour');
					if (sColorDropdown) 
					{
						sColorDropdown.value = matched.Color;
						sColorDropdown.classList.add("selected");
					}
				}
				if (matched.Band) {
					const bandDropdown = sectionElement.querySelector('#wearBand');
					if (bandDropdown) 
					{
						bandDropdown.value = matched.Band;
						bandDropdown.classList.add("selected");
					}
				}
				if (matched.BandSize) {
					const bandSizeDropdown = sectionElement.querySelector('#wearBandSize');
					if (bandSizeDropdown) 
					{
						bandSizeDropdown.value = matched.BandSize;
						bandSizeDropdown.classList.add("selected");
					}
				}
				if (matched.CaseSize) {
					const caseSizeDropdown = sectionElement.querySelector('#wearCaseSize');
					if (caseSizeDropdown) 
					{
						caseSizeDropdown.value = matched.CaseSize;
						caseSizeDropdown.classList.add("selected");
					}
				}
			}
			// ... add others like CaseSize if required
				sectionElement.querySelector('.vha-ign-sec-orig-price').textContent = `$${matched['SSJ_Price']}`;
		 
				const rewardValue = matched1.Discount_RewardValue || 0;
				const discountedPrice = parseFloat(matched['SSJ_Price']) - parseFloat(rewardValue || 0);
				if(discountedPrice < 0)
					discountedPrice = 0.00;
				
				sectionElement.querySelector('.vha-ign-sec-disc-price').textContent = `$${discountedPrice.toFixed(2)}`;
				
		        const bundleRow = sectionElement.querySelector(".vha-ign-bundle-col");
				if (bundleRow) {
				  bundleRow.setAttribute("data-product-id", matched.SKU);
				}
				
				sectionElement.querySelector('.vha-ign-totalcost-soft .min-cost').textContent = `$${matched['TotalPrice']}`;
				//updateSoftBundleTotalPrice(tileElement);
				/*tileElement.querySelector('.other-main-orig-pri').textContent = `$${matched1['BundlePrice']}`;
				tileElement.querySelector('.other-main-disc-pri').textContent = `$${matched1['DiscountedBundlePrice']}`;*/
			} else {
				console.log('No matching SKU with bundle rank and MSISDN found.');
			}
	}
	function updateSoftBundleTotalPrice(tile)
	{
		 if (!tile) return;
		 
		 // Collect all secondary prices inside this tile
		const origEls = tile.querySelectorAll(".vha-ign-sec-orig-price");
		const discEls = tile.querySelectorAll(".vha-ign-sec-disc-price");
		
		let origTotal = 0;
		let discTotal = 0;
	 
		origEls.forEach(el => {
		  origTotal += parseFloat(el.textContent.replace(/[^0-9.]/g, "")) || 0;
		});
	 
		discEls.forEach(el => {
		  discTotal += parseFloat(el.textContent.replace(/[^0-9.]/g, "")) || 0;
		});
		
		   // Update header section in the tile
			const origPri = document.querySelector(".totorigPrice");
			const discPri = document.querySelector(".totdiscPrice");
		 
			if (origPri) origPri.textContent = `$${origTotal.toFixed(2)}`;
			if (discPri) discPri.textContent = `$${discTotal.toFixed(2)}`;
		 
			/*console.log("Tile updated:", {
			  tileId: tile.getAttribute("data-id"),
			  origTotal,
			  discTotal
			});*/
	}
	function captureSoftDropdownChange(dropdownElement, selectedValue) {
	  // find parent tile
	  let tile = dropdownElement.closest(".vha-ign-recom-item");
	  if (!tile) return;
	 
	  // nearest MSISDN
	  let msisdnElem = dropdownElement.closest(".vha-ign-msisdn-group")
						?.querySelector(".vha-ign-msisdn");
	  let msisdn = msisdnElem ? msisdnElem.textContent.trim() : null;
	 
	  // nearest productId
	  const selectedOption = Array.from(dropdownElement.options).find(opt => opt.value === selectedValue);
	  //let productElem = dropdownElement.closest("[data-product-id]");
	  let productId = selectedOption ? selectedOption.getAttribute("data-sku") : null;
	  let termId = selectedOption ? selectedOption.getAttribute("value") : null;
	 
	  // category (like Device, Wearable, etc.)
	  let rankGroup = dropdownElement.closest(".vha-ign-rank-group");
	  let category = rankGroup?.querySelector(".vha-ign-bundle-col[data-cat]")?.getAttribute("data-cat");
	  //let category = categoryElem ? categoryElem.getAttribute("data-cat") : null;
	 
	  if (!msisdn || !productId) {
		if(termId)
		{
		}
		else
		{
			console.warn("Could not find msisdn or productId for dropdown:", dropdownElement);
			return;
		}
	  }
	 
	  // collect all dropdowns in same group
	  let bundleDetails = dropdownElement.closest(".vha-ign-bundle-details"); // adjust class if needed
	  let allDropdowns = bundleDetails ? bundleDetails.querySelectorAll("select") : [dropdownElement];
	 
	  let options = {};
	  allDropdowns.forEach(dd => {
		let name = dd.name || dd.getAttribute("id") || "option";
		let value = dd.value;
		options[name] = value;
	  });
	 
	 
	  let origPriceElem = rankGroup?.querySelector(".vha-ign-sec-orig-price").textContent.trim();
	  let discountPriceElem = rankGroup?.querySelector(".vha-ign-sec-disc-price").textContent.trim();
	  let totalPriceElem = rankGroup?.querySelector(".min-cost").textContent.trim();
	  let termtxt = rankGroup?.querySelector(".months").textContent.trim();
	  let term = termtxt.match(/\d+/)[0];
	  /*function parsePrice(val) {
		if (!val) return null;
		return parseFloat(val.replace(/[^0-9.-]/g, ""));
	  }*/
	 
	  // check if entry already exists
	  let existing = pendingUpdates.find(u =>
		u.msisdn === msisdn &&
		u.productId === productId &&
		u.category === category
	  );
	 
	  if (existing) {
		existing.options = options;
		existing.pricing = pricing;
	  } else {
		  const tileId = tile.getAttribute("data-id").slice(-1);
		pendingUpdates.push({
		  BundleId: tileId,
		  MSISDN: msisdn,
		  Category: category,
		  Item_Code: productId,
		  OrigPrice: origPriceElem,
		  DiscountPrice: discountPriceElem,
		  TotalPrice: totalPriceElem,
		  DeviceTerm: term,
		  UI_Capacity: options.deviceStorage,
		  UI_Color: options.deviceColour,
		  Color: options.wearColour,
		  UI_Band: options.wearBand,
		  UI_BandSize: options.wearBandSize,
		  UI_CaseSize: options.wearCaseSize
		});
	  }
	}
	function updateSelectSoftBundleTotalPrice(cartJSON)
	{
		var totalDiscPrice = 0;
 
		cartJSON.bundles.forEach(bundleObj => {
		  bundleObj.Bundle.forEach(b => {
			// Check if it's either a SoftBundle or Mix bundle
			if (b.BundleCategory === "SoftBundle" && b.BundleSelection === "Mix") {
			  b.services.forEach(service => {
				Object.keys(service).forEach(key => {
				  const items = service[key];
				  if (Array.isArray(items)) {
					items.forEach(item => {
						 if(item.Action == "Not Interested") return;//Shital-08-01-2026 reprice issue on not interested
					  if (item.DiscountPrice) {
						// remove '$' and convert to float
						const price = parseFloat(item.DiscountPrice.replace('$', '').trim());
						if (!isNaN(price)) totalDiscPrice += price;
					  }
					});
				  }
				});
			  });
			}
		  });
		});
		 
		//console.log("Total OrigPrice:", `$${totalOrigPrice.toFixed(2)}`);
		const selectAmt = document.querySelector('.selectAmt');
		if(selectAmt)
			selectAmt.textContent = `${totalDiscPrice.toFixed(2)}`;//Shital-08-01-2026 removed $ to solve double occurence 
	}
	function getSoftTileProductIds() {
		const categories = {};
 
		  Array.from(document.querySelectorAll('.vha-ign-recom-item'))
			.forEach(tile => {
			  Array.from(tile.querySelectorAll('.vha-ign-bundle-col'))
				.forEach(row => {
				  const id = row.getAttribute('data-product-id');
				  const category = row.getAttribute('data-cat') || "uncategorized";
		 
				  if (id) {
					if (!categories[category]) {
					  categories[category] = new Set(); // deduplicate
					}
					categories[category].add(id);
				  }
				});
			});
		 
		  // turn Sets into arrays
		  Object.keys(categories).forEach(cat => {
			categories[cat] = [...categories[cat]];
		  });
		 
		  return categories;
	}
	function updateSoftVisibleStockText(stockMap,replinishDate) {
		document.querySelectorAll('.vha-ign-recom-item').forEach(tile => {
		 
			const rows = Array.from(tile.querySelectorAll('.vha-ign-bundle-col'));
		 
			rows.forEach((row, idx) => {
			  const productId = row.getAttribute('data-product-id');
		 
				if (productId && stockMap[productId]) {
					const nextRow = row.children[1]; // get very next bundle row
					if (nextRow) {
						const status = stockMap[productId];
						if (!status) return;
						const stockContainer = nextRow.querySelector('.vha-scj-stock');
						const statusEl = nextRow.querySelector('.vha-scj-stock-status');
						let statusText = '';
						let sreplinishDate = replinishDate[productId];

						switch (status) {
						  case 'Available':
							statusText = 'In stock';
							nextRow.querySelector('.vha-ign-NO-msg').style.display = "none";
							nextRow.querySelector('.vha-ign-BO-msg').style.display = "none";
							nextRow.querySelector('.stock-check-success').style.display = "block";
							nextRow.querySelector('.stock-check-NO').style.display = "none";
							nextRow.querySelector('.stock-check-LS').style.display = "none";
							break;
						  case 'Non-Orderable':
							statusText = 'Out of Stock';
							nextRow.querySelector('.vha-ign-NO-msg').style.display = "block";
							nextRow.querySelector('.vha-ign-BO-msg').style.display = "none";
							nextRow.querySelector('.stock-check-NO').style.display = "block";
							nextRow.querySelector('.stock-check-success').style.display = "none";
							nextRow.querySelector('.stock-check-LS').style.display = "none";
							break;
						  case 'Back Order':
							statusText = 'Back-order';
							nextRow.querySelector('.vha-ign-BO-msg').style.display = "block";
							nextRow.querySelector('.vha-ign-NO-msg').style.display = "none";
							nextRow.querySelector('.stock-check-success').style.display = "block";
							nextRow.querySelector('.stock-check-NO').style.display = "none";
							nextRow.querySelector('.stock-check-LS').style.display = "none";
							nextRow.querySelector('.vha-ign-rep-date').textContent = sreplinishDate;
							break;
						  case 'Low Stock':
							statusText = 'Low Stock';
							nextRow.querySelector('.vha-ign-NO-msg').style.display = "none";
							nextRow.querySelector('.vha-ign-BO-msg').style.display = "none";
							nextRow.querySelector('.stock-check-LS').style.display = "block";
							nextRow.querySelector('.stock-check-NO').style.display = "none";
							nextRow.querySelector('.stock-check-success').style.display = "none";
							break;
						  default:
							statusText = '';
						}

						statusEl.textContent = statusText;
						statusEl.style.display = "block";
						stockContainer.style.display = "block";
			 
						//console.log(`Product ${productId} → updated NEXT row to ${status}`);
					}
				}
			});
		  });
	}
}