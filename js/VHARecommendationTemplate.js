if (typeof VHARecommendationTemplate === "undefined") {
	console.log("VHARecommendationTemplate Loaded");
	var hardBundlesJson = {};
    var VHARecommendationTemplate = {};
		function OriginalJSON(){
			var OrgJSON = {
			   /*"MessageId":"",
			   "MessageType":"Integration Object",                                                   
			   "IntObjectName":"VHA Next Best Action Request",
			   "IntObjectFormat":"Siebel Hierarchical",
			   "ListOfVHANextBestActionRequest":{
				  "NextBestActionRequest":{*/
					 "SubjectID":"",      //Account Id
					 "ContextName":"Account",
					 "ContainerName":"NextBestAction",
					 "Channel":"",        //Care/Retail based on Siebel User Login
					 "Direction":"Inbound",
					 "ExternalID":"",     //OrderId     
					 //"ListOfContexts":{
						"Contexts":[
						]
					 //}
				  //}
			   //}
			}
		return OrgJSON;
	}
	function OriginalCartJSON(){
			var OrgCartJSON = {
				 bundles: []
			}
		return OrgCartJSON;
	}
	function createPerRecommendationsOtherHTML(pageClass) {
		// Find the existing container where recommendations should be appended
		const page = document.querySelector(`.${pageClass}`);
		const recomContainer = page.querySelector(".vha-ign-recm-C1-row3");
		if (!recomContainer) {
			console.error("Container for Personalised recommendations not found!");
			return;
		}
		// Recommendation Section
		const section = document.createElement("div");
		section.className = "vha-ign-recom-section-other VHAIGNDisplayNone";
		
		// Subheader
		const topsectionsubHeader = document.createElement("div");
		topsectionsubHeader.className = "vha-ign-recom-sub-border-other";
		
		/*hardJSON.forEach(data => {
			const card = createRecommendationCard(data);
			topsectionsubHeader.appendChild(card);
		});*/
		
		
		const carouselDiv = document.createElement("div");
		carouselDiv.className = "vha-ign-carousel-container";
		const carouselTrkCont = document.createElement("div");
		carouselTrkCont.className = "vha-ign-carousel-track-container";
		const carouselTrk = document.createElement("div");
		carouselTrk.className = "vha-ign-carousel-track";
		carouselTrk.id = "carousel-track";
		
		carouselTrkCont.appendChild(carouselTrk);
		//carouselTrk.appendChild(topsectionsubHeader);
		
		const carouselTNav = document.createElement("div");
		carouselTNav.className = "vha-ign-carousel-footer";
		/*const carouselTCnt = document.createElement("span");
		carouselTCnt.className = "vha-ign-carousel-counter";
		carouselTCnt.id = "carousel-counter";*/
		const carouselTStat = document.createElement("span");
		carouselTStat.className = "vha-ign-carousel-counter";
		const carouselPrev = document.createElement("button");
		carouselPrev.className = "vha-ign-carousel-Prev carousel-btns";
		carouselPrev.textContent = "<";
		carouselPrev.id = "prev";
		const carouselNxt = document.createElement("button");
		carouselNxt.className = "vha-ign-carousel-Nxt carousel-btns";
		carouselNxt.textContent = ">";
		carouselNxt.id = "next";
		
		carouselTNav.appendChild(carouselTStat);
		carouselTNav.appendChild(carouselPrev);
		carouselTNav.appendChild(carouselNxt);
		
		
		/*hardBundlesJson.HardBundles.forEach(item => {
		  const tile = document.createElement('div');
		  tile.classList.add('vha-ign-tile');
		  tile.innerHTML = `
			<h3>${item.Label}</h3>
			<p>${item.Data_Allowance_National_GB}</p>
			<p>${item.CustomerCost}</p>
			<button>Select</button>
			<button>Not Interested</button>
		  `;
		  carouselTrk.appendChild(tile);
		});*/
		createHardBundleTilesData(carouselTrk);
		
		carouselDiv.appendChild(carouselTrkCont);
		carouselDiv.appendChild(carouselTNav);
		
		topsectionsubHeader.appendChild(carouselDiv);
		section.appendChild(topsectionsubHeader);
		recomContainer.appendChild(section);
		const tiles = document.querySelectorAll(".vha-ign-tile");
		if(tiles.length > 3)
			carouselTStat.textContent = `1-3 of ${tiles.length} items`;
	    else
			carouselTStat.textContent = `1-${tiles.length} of ${tiles.length} items`;
		
		//Reset Bundle Label
		document.querySelectorAll(".vha-ign-tile").forEach(tile => {
		  const tileId = tile.getAttribute("data-id");
		  if (!tileId) return;
		 
		  // assuming last character is the rank (adjust if it's more than one digit)
		   // const rank = tileId.slice(-1);
			const rankStr = tileId.match(/\d+$/)?.[0]; 
			const rank = rankStr ? Number(rankStr) : undefined;
		 
		  // find matching bundle in HardBundlesJson
		  const match = hardBundlesJson.HardBundles.find(b => {
			return String(b.BundleParentRank) === String(rank);  // or b.BundleRank depending on field
		  });
		 
		  if (match) {
			const header = tile.querySelector(".vha-ign-name-section");
			if (header) {
			  header.textContent = match.BundleParentLabel || "Unnamed Plan";
			}
		  }
		});
		
		// Stock Check - Get Product Ids of each Tile Category wise
		const sCatProductIds = getTileProductIds();
		for (const [cat, ids] of Object.entries(sCatProductIds)) {
		  window[`${cat}Ids`] = ids;
		  callStockCheckWorkflow(cat, ids);
		}
		console.log(sCatProductIds);   
		
	}
	function getTileProductIds() {
		const categories = {};
 
		  Array.from(document.querySelectorAll('.vha-ign-tile'))
			.filter(tile => tile.style.display !== "none") // skip hidden tiles
			.forEach(tile => {
			  Array.from(tile.querySelectorAll('.vha-ign-bundle-row'))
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
	function callStockCheckWorkflow(cat, ids) {
		new Promise(function (resolve, reject) {
			setTimeout(() => {
				try {
					const BS = SiebelApp.S_App.GetService("Workflow Process Manager");
					const Inputs = SiebelApp.S_App.NewPropertySet();

					Inputs.SetProperty("ProcessName", "VHA SSJ Stock Check Process");
					Inputs.SetProperty("OrdFunction", "Acquisition");
					Inputs.SetProperty("PostCode", "");
					Inputs.SetProperty("QuoteId", "");
					if(cat === "Handset" || cat === "Tablet" || cat === "Modem")
					{
						Inputs.SetProperty("SrcType", "VHA SSJ Product Info IO");
						const conditions = ids
							.map(code => `[VHA SSJ Product Info.Product_Code] = '${code}'`)
							.join(" OR ");
						const srcVal = `[VHA SSJ Product Info.Type] = 'UniqueDevice' AND (${conditions})`;
						Inputs.SetProperty("SrcVal", srcVal);
					}
					if(cat === "Wearable")
					{
						Inputs.SetProperty("SrcType", "VHASSJWearableIO");
						const conditions = ids
							.map(code => `[VHA Secondary Device Matrix UI BC.Product Code] = '${code}'`)
							.join(" OR ");
						const srcVal = `(${conditions})`;
						Inputs.SetProperty("SrcVal", srcVal);
					}
					if(cat === "Accessory")
					{
						Inputs.SetProperty("SrcType", "VHASSJAccessoryMatrixIO");
						const conditions = ids
							.map(code => `[VHA Accessory Matrix BC.Product Code] = '${code}'`)
							.join(" OR ");
						const srcVal = `(${conditions})`;
						Inputs.SetProperty("SrcVal", srcVal);
					}

					const Output = BS.InvokeMethod("RunProcess", Inputs);
					const resultSet = Output?.GetChildByType("ResultSet");
					const outSiebMsg = resultSet?.GetChildByType("OutSiebMsg");
					var finalOutput = "";
					if(cat === "Handset" || cat === "Tablet" || cat === "Modem")
					{
						finalOutput = outSiebMsg?.childArray?.[0]?.childArray?.[0]?.childArray?.[0]?.childArray;
					}
					else
					{
						finalOutput = outSiebMsg?.childArray?.[0]?.childArray?.[0]?.childArray?.[1]?.childArray;
					}

					resolve(finalOutput);
				} catch (e) {
					reject(e);
				}
			}, 0);
		}).then(function (output) {
			console.log("Workflow executed successfully:", output);
			let stockMap = {};
			let replinishDate = {};

			if (!output) {
			  console.warn("Output is undefined");
			  return;
			}
			const arr = Array.isArray(output) ? output : [output];
			arr.forEach(obj =>{
				stockMap[obj.propArray.SKU] = obj.propArray.StockAvailability;
				replinishDate[obj.propArray.SKU] = obj.propArray.EstDeliveryDt;
			});
			console.log(stockMap);
			console.log(replinishDate);
			if(document.querySelector('.vha-ign-recom-bun-dynamic').classList.contains('active'))
				updateSoftVisibleStockText(stockMap,replinishDate);
			else if(document.querySelector('.vha-ign-recom-bun-other').classList.contains('active'))
				updateVisibleStockText(stockMap,replinishDate);
	
		}).catch(function (error) {
			console.error("Workflow execution failed:", error);
		});
	}
	function updateVisibleStockText(stockMap,replinishDate) {
		document.querySelectorAll('.vha-ign-tile').forEach(tile => {
			if (tile.style.display === "none") return; // skip hidden tiles
		 
			const rows = Array.from(tile.querySelectorAll('.vha-ign-bundle-row'));
		 
			rows.forEach((row, idx) => {
			  const productId = row.getAttribute('data-product-id');
		 
				if (productId && stockMap[productId]) {
					const nextRow = rows[idx + 1]; // get very next bundle row
					if (nextRow) {
						const status = stockMap[productId];
						if (!status) return;
						const stockContainer = nextRow.querySelector('.vha-scj-stock');
						const statusEl = nextRow.querySelector('.vha-scj-stock-status');
						let statusText = '';
						let sreplinishDate = replinishDate[productId];

						switch (status) {
						  case 'Available':
							statusText = 'In Stock';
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
	document.addEventListener("DOMContentLoaded", () => {
		const tiles = document.querySelectorAll(".vha-ign-tile");
		const track = document.getElementById("carousel-track");
		const container = document.querySelector(".vha-ign-carousel-container"); // wrapper div
		
		let currentIndex = 0;
		const itemsPerPage = 3;
		updateCarousel(tiles,track,container,currentIndex,itemsPerPage);
	});
	function updateCarousel(tiles,track,container,currentIndex,itemsPerPage) {
	    // 1. Hide all tiles
		tiles.forEach(tile => {
		tile.style.display = "none";
		});

		// 2. Show only the current page of tiles
		for (let i = currentIndex; i < currentIndex + itemsPerPage && i < tiles.length; i++) {
			tiles[i].style.display = "block";
		}

		// 3. Update counter text inside container
		const counter = container.querySelector(".vha-ign-carousel-counter");
		if (counter) {
			const start = currentIndex + 1;
			const end = Math.min(currentIndex + itemsPerPage, tiles.length);
			counter.textContent = `${start} – ${end} of ${tiles.length} items`;
		}
	}
	function createHardBundleTilesData(carouselTrk)
	{
		const groupedByParent = groupByParentRank(hardBundlesJson.HardBundles);
 
		// Render tiles
		Object.entries(groupedByParent).forEach(([parentRank, bundles]) => {
			const tile = document.createElement("div");
			tile.classList.add("vha-ign-tile");
		 
			// Price section (take min cost across bundles)
			const origPrice = Math.min(...bundles.map(b => parseFloat(b.BundlePrice || "0")));
			const discPrice = Math.min(...bundles.map(b => parseFloat(b.DiscountedBundlePrice || "0")));
			//Preety-06/01/2026-4493
			if(origPrice == discPrice){
			var priceSection = `
				
				<div class="vha-ign-tile-section vha-ign-price-section">\
					<h1 class = "other-main-disc-pri">$${discPrice.toFixed(2)}</h1>
					<p class = "other-main-permnth">per month</p>
				</div>
			`;
			}else{
				var priceSection = `
				
				<div class="vha-ign-tile-section vha-ign-price-section">
					<span class = "other-main-orig-pri">$${origPrice.toFixed(2)}</span>
					<h1 class = "other-main-disc-pri">$${discPrice.toFixed(2)}</h1>
					<p class = "other-main-permnth">per month</p>
				</div>
			`;
			}
			//End-Preety-06/01/2026-4493
		 
			// Names section - ${bundles.map(b => `<h4>${b.BundleName || "Unnamed Plan"}</h4>`).join("")}
			const nameSection = `
				<div class="vha-ign-tile-section vha-ign-name-section">
				</div>
			`;
		 
			// Details section (MSISDN → Rank → Bundles)
			const byMSISDN = groupByMSISDN(bundles);
			const detailsSection = `
				<div class="vha-ign-tile-section vha-ign-details-section">
					${Object.entries(byMSISDN).map(([msisdn, listMsisdn], msisdnIdx, msisdnArr) => {
						const byRank = groupByRank(listMsisdn);
		 
						return `
							<div class="vha-ign-msisdn-group">
								<div class = "vha-ign-msisdn">${(!msisdn || msisdn.toLowerCase() === "unknown") ? "New Service" : msisdn}</div>
								${Object.entries(byRank).map(([rank, listRank], rankIdx, rankArr) => `
									<div class="vha-ign-rank-group">
										${listRank.map(b => `
										    <div class = "vha-ign-other-label">${renderBundleLabels(b)}</div>
											<div class="vha-ign-bundle-details">
												${renderBundleDetails(b)}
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
		 
			// Actions
			const actionSection = `
				<div class="vha-ign-tile-section vha-ign-action-section">
					<button class = "other-select" id = "other-select">Select</button>
					<button class = "other-NI" id = "other-NI">Not Interested</button>
				</div>
			`;
			let ParentRank = bundles[0].BundleParentRank;
		    tile.setAttribute("data-id", "BPRank"+ParentRank);
			tile.innerHTML = `
				${priceSection}
				${nameSection}
				${detailsSection}
				${actionSection}
			`;
		 
			carouselTrk.appendChild(tile);
		});
	}
	function renderBundleLabels(b){
		if ((b.Category === "Voice" || b.Category === "MBB") && b.SubCategory === "Plan") 
		{
			//Preety-06/01/2026-4493
		var orignPrice = parseFloat(b.SSJ_Price || 0).toFixed(2);
			var discPrice = Math.max(0,parseFloat(b.SSJ_Price || 0) - parseFloat(b.Discount_RewardValue || 0)).toFixed(2);
			if(orignPrice == discPrice){
			var priceSection = `
			<span>From:</span>
					<span class = "vha-ign-sec-disc-price">$${discPrice} </span>
					<span>per month</span>`;
			}else{
				var priceSection = `
			<span>From:</span>
					<span class = "vha-ign-sec-orig-price">$${orignPrice} </span>
					<span class = "vha-ign-sec-disc-price">$${discPrice} </span>
					<span>per month</span>`;
			}	
			//End-Preety-06/01/2026-4493
			return `			
			  <div class="vha-ign-bundle-row">
				<div class="value vha-ign-equip-label" data-rank = "${b.Rank}">
				  ${b.Label || "Unknown"}
				  <span class="divider"></span>
				  ${(b.SSJ_Data_Entitlement) || "0GB"}
				</div>
			  </div>
			  <div class = "vha-ign-bundle-row"> 
				<div>						  
					${priceSection}
				</div>
			  </div>
			`;
		  }
		  if((b.Category === "NBN" || 
		    b.Category === "Fixed Wireless" || b.Category === "Vision" || b.Category === "Opticomm" || b.Category === "Modem") && b.SubCategory === "Plan") 
		  {
			  //Preety-06/01/2026-4493
			var orignPrice = parseFloat(b.SSJ_Price || 0).toFixed(2);
			var discPrice = Math.max(0,parseFloat(b.SSJ_Price || 0) - parseFloat(b.Discount_RewardValue || 0)).toFixed(2);
			if(orignPrice == discPrice){
			var priceSection = `
			<span>From:</span>
					<span class = "vha-ign-sec-disc-price">$${discPrice} </span>
					<span>per month</span>`;
			}else{
				var priceSection = `
			<span>From:</span>
					<span class = "vha-ign-sec-orig-price">$${orignPrice} </span>
					<span class = "vha-ign-sec-disc-price">$${discPrice} </span>
					<span>per month</span>`;
			}
//End-Preety-06/01/2026-4493			
		return `			
			  <div class="vha-ign-bundle-row">
				<div class="value vha-ign-equip-label" data-rank = "${b.Rank}">
				  ${b.Label || "Unknown"}
				  <span class="divider"></span>
				  ${(b.SSJ_Download_Speed) || "00Mbps"}
				</div>
			  </div>
			  <div class = "vha-ign-bundle-row">
				<div>						  
					${priceSection}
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
			  let hardBundles = b.HardBundleSKUs;
			  if (!Array.isArray(hardBundles)) {
				  hardBundles = [hardBundles];
			  }
			  //Preety-06/01/2026-4493
				 var orignPrice = parseFloat(hardBundles[0]?.SSJ_Price || 0).toFixed(2);
			  var discPrice = Math.max(0,parseFloat(hardBundles[0]?.SSJ_Price || 0) - parseFloat(b.Discount_RewardValue || 0));
				if(orignPrice == discPrice){
				var priceSection = `
				<span>From:</span>
						<span class = "vha-ign-sec-disc-price">$${discPrice} </span>
						<span>per month</span>`;
				}else{
					var priceSection = `
				<span>From:</span>
						<span class = "vha-ign-sec-orig-price">$${orignPrice} </span>
						<span class = "vha-ign-sec-disc-price">$${discPrice} </span>
						<span>per month</span>`;
				}
   //End-Preety-06/01/2026-4493
			return `
			  <div class="vha-ign-bundle-row" data-product-id = "${hardBundles[0]?.SKU}" data-cat = "${b.Category}">
				<div class="value vha-ign-equip-label" data-rank = "${b.Rank}">${b.Label || "N/A"}</div>
			  </div>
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
			  <div class = "vha-ign-bundle-row"> 
				<div>
					${priceSection}
				</div>
				<div class = "vha-ign-totalcost">
					<span class = "min-cost">$${(hardBundles[0]?.TotalPrice + " ") || "$0.00"}</span>
					<span>min. cost over</span>
					<span class = "months">${(b.ValidPaymentTerm + " " +"months") || "0"}</span>
				</div>
			  </div>
			`;
		  }
		  if (b.Category === "Mobile Add Ons" || b.Category === "Home Internet Add Ons" || b.Category === "Device Add Ons") {
			 //Preety-06/01/2026-4493
			 var orignPrice = parseFloat(b.SSJ_Price || 0).toFixed(2);
			  var discPrice = Math.max(0,parseFloat(b.SSJ_Price || 0) - parseFloat(b.Discount_RewardValue || 0)).toFixed(2);
				if(orignPrice == discPrice){
				var priceSection = `
				<span>From:</span>
						<span class = "vha-ign-sec-disc-price">$${discPrice} </span>
						<span>per month</span>`;
				}else{
					var priceSection = `
				<span>From:</span>
						<span class = "vha-ign-sec-orig-price">$${orignPrice} </span>
						<span class = "vha-ign-sec-disc-price">$${discPrice} </span>
						<span>per month</span>`;
				}
				//End-Preety-06/01/2026-4493
			return `
			  <div class="vha-ign-bundle-row">
				<div class="value vha-ign-equip-label" data-rank = "${b.Rank}">${b.Label || "N/A"}</div>
			  </div>
			  <div class = "vha-ign-bundle-row"> 
				<div>						  
					${priceSection}
				</div>
			  </div>
			`;
		  }
		  return `
			<div class="vha-ign-bundle-row">
			</div>
		  `;
	}
	function renderBundleDetails(b) {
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
					<select class="devicedrpdwn" id = "deviceStorage">
						${renderDrpdwnDetails(b, "deviceStorage")}
					</select>
				</div>
			</div>
			<div class="dropdownrow">
				<div class="label">Colour</div>
				<div class="value">
					<select class="devicedrpdwn" id = "deviceColour">
						${renderDrpdwnDetails(b, "deviceColour")}
					</select>
				</div>
			</div>
		  `;
	    }
		if(b.Category === "Wearable")
		{
		  return `
			<div class="dropdownrow">
				<div class="label">Colour</div>
				<div class="value">
					<select class="devicedrpdwn" id = "wearColour">
						${renderDrpdwnDetails(b, "wearColour")}
					</select>
				</div>
			</div>
			<div class="dropdownrow">
				<div class="label">Case size</div>
				<div class="value">
					<select class="devicedrpdwn" id = "wearCaseSize">
						${renderDrpdwnDetails(b, "wearCaseSize")}
					</select>
				</div>
			</div>
			<div class="dropdownrow">
				<div class="label">Band</div>
				<div class="value">
					<select class="devicedrpdwn" id = "wearBand">
						${renderDrpdwnDetails(b, "wearBand")}
					</select>
				</div>
			</div>
			<div class="dropdownrow">
				<div class="label">Band size</div>
				<div class="value">
					<select class="devicedrpdwn" id = "wearBandSize">
						${renderDrpdwnDetails(b, "wearBandSize")}
					</select>
				</div>
			</div>
		  `;
	    } 
		if((b.Category === "NBN" || 
		    b.Category === "Fixed Wireless" || b.Category === "Vision" || b.Category === "Opticomm") && b.SubCategory === "Plan")
		{
		  return `
			<div class="row">
				<div class="label">Download</div>
				<div class="value">${(b.SSJ_Download_Speed + "Mbps") || "0Mbps"}</div>
			</div>
			<div class="row">
				<div class="label">Upload</div>
				<div class="value">${(b.SSJ_Upload_Speed + "Mbps") || "0Mbps"}</div>
			</div>
		  `;
	    }
		return `
		    <p></p>
		`;
	}
	function renderDrpdwnDetails(b, dropdwncase)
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
			default: return "";
		  }
		  
		  // Collect unique value → sku pairs
		  let hardBundleList = b.HardBundleSKUs;
		  const uniqueMap = new Map();
			// If it's a single object, wrap it in an array
			if (!Array.isArray(hardBundleList)) {
			  hardBundleList = [hardBundleList];
			}
			 
			hardBundleList?.forEach(item => {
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
		  return [...uniqueMap.entries()]
			.map(([val, sku]) => `<option data-sku="${sku}" value="${val}">${val}</option>`)
			.join("");
	}
	function handleDropdownChange(dropdownElement, event) {
	
		const selectedOption = dropdownElement.options[dropdownElement.selectedIndex];
		const selectedSKU = selectedOption?.getAttribute('data-sku');
		if (!selectedSKU) return;
	 
		// STEP 1: Find the tile (whole card)
		const tileElement = dropdownElement.closest('.vha-ign-tile');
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
		const matched1 = hardBundlesJson.HardBundles.find(item =>
			item.BundleParentRank === bundleParentRank &&
			item.Rank === dataRank
		);
		 
		if (!matched1) {
		  console.warn("No HardBundle matched for rank:", bundleParentRank, "and dataRank:", dataRank);
		  return; // exit early, nothing to do
		}
		
		let matched = null;
 
		if (Array.isArray(matched1.HardBundleSKUs)) {
		  matched = matched1.HardBundleSKUs.find(item => item.SKU === selectedSKU);
		} else if (matched1.HardBundleSKUs) {
		  // If it's a single object, wrap into array
		  matched = (matched1.HardBundleSKUs.SKU === selectedSKU) ? matched1.HardBundleSKUs : null;
		}
	 
		if (matched) {
			//  Apply only inside this section (Tablet OR Device OR Wearable)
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
				
		        const bundleRow = sectionElement.querySelector(".vha-ign-bundle-row");
				if (bundleRow) {
				  bundleRow.setAttribute("data-product-id", matched.SKU);
				}
				
				sectionElement.querySelector('.vha-ign-totalcost .min-cost').textContent = `$${matched['TotalPrice']}`;
				updateHardBundleTotalPrice(tileElement);
				/*tileElement.querySelector('.other-main-orig-pri').textContent = `$${matched1['BundlePrice']}`;
				tileElement.querySelector('.other-main-disc-pri').textContent = `$${matched1['DiscountedBundlePrice']}`;*/
			} else {
				console.log('No matching SKU with bundle rank and MSISDN found.');
			}
	}
	function updateHardBundleTotalPrice(tile)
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
			const origPri = tile.querySelector(".other-main-orig-pri");
			const discPri = tile.querySelector(".other-main-disc-pri");
		 
			if (origPri) origPri.textContent = `$${origTotal.toFixed(2)}`;
			if (discPri) discPri.textContent = `$${discTotal.toFixed(2)}`;
		 
			/*console.log("Tile updated:", {
			  tileId: tile.getAttribute("data-id"),
			  origTotal,
			  discTotal
			});*/
	}
	function sortRecomXML(recomXML)
	{
		// Get all <HardBundle> elements
		const hardBundles = Array.from(recomXML.querySelectorAll("HardBundle"));
		const hardBundlesOffers = Array.from(recomXML.querySelectorAll("HardBundleOffers"));
		const softBundles = Array.from(recomXML.querySelectorAll("SoftBundle"));
		const softBundlesOffers = Array.from(recomXML.querySelectorAll("SoftBundleOffers"));
		const pickAndMix = Array.from(recomXML.querySelectorAll("PickAndMix")); //Lakshmi: Pick and mix changes
		const pickNMixOffers = Array.from(recomXML.querySelectorAll("PickAndMixOffers"));//Kovid 02/12/2025: Added to retrieve offers for Pic&Mix
		 
		// Sort them (original XML stays intact)
		const sortedHardBundles = hardBundles.slice().sort((a, b) => {
			const parentRankA = parseInt(a.querySelector("BundleParentRank")?.textContent || "0", 10);
			const parentRankB = parseInt(b.querySelector("BundleParentRank")?.textContent || "0", 10);
		 
			if (parentRankA !== parentRankB) {
				return parentRankA - parentRankB;
			}
		 
			const grpA = a.querySelector("MSISDN")?.textContent || "";
			const grpB = b.querySelector("MSISDN")?.textContent || "";
			if (grpA !== grpB) {
				return grpA.localeCompare(grpB);
			}
		 
			const rankA = parseInt(a.querySelector("Rank")?.textContent || "0", 10);
			const rankB = parseInt(b.querySelector("Rank")?.textContent || "0", 10);
		 
			return rankA - rankB;
		});
		const sortedSoftBundles = softBundles.slice().sort((a, b) => {
			const parentRankA = parseInt(a.querySelector("BundleParentRank")?.textContent || "0", 10);
			const parentRankB = parseInt(b.querySelector("BundleParentRank")?.textContent || "0", 10);
		 
			if (parentRankA !== parentRankB) {
				return parentRankA - parentRankB;
			}
		 
			const grpA = a.querySelector("MSISDN")?.textContent || "";
			const grpB = b.querySelector("MSISDN")?.textContent || "";
			if (grpA !== grpB) {
				return grpA.localeCompare(grpB);
			}
		 
			const rankA = parseInt(a.querySelector("Rank")?.textContent || "0", 10);
			const rankB = parseInt(b.querySelector("Rank")?.textContent || "0", 10);
		 
			return rankA - rankB;
		});
		// Lakshmi: Pick and Mix changes sorted start
		const sortedPickAndMixBundles = pickAndMix.slice().sort((a, b) => {
			const parentRankA = parseInt(a.querySelector("BundleParentRank")?.textContent || "0", 10);
			const parentRankB = parseInt(b.querySelector("BundleParentRank")?.textContent || "0", 10);
		 
			if (parentRankA !== parentRankB) {
				return parentRankA - parentRankB;
			}
		 
			const grpA = a.querySelector("MSISDN")?.textContent || "";
			const grpB = b.querySelector("MSISDN")?.textContent || "";
			if (grpA !== grpB) {
				return grpA.localeCompare(grpB);
			}
		 
			const rankA = parseInt(a.querySelector("Rank")?.textContent || "0", 10);
			const rankB = parseInt(b.querySelector("Rank")?.textContent || "0", 10);
		 
			return rankA - rankB;
		});
		// Lakshmi: Pick and Mix changes sorted end
		// Convert sorted HardBundles → JSON, keep original + sorted sequence
		hardBundlesJson = {
			HardBundles: sortedHardBundles.map((hb, sortedIndex) => {
				const originalIndex = hardBundles.indexOf(hb); // original position in XML
				const jsonObj = xmlToJson(hb);
				jsonObj._OriginalSequence = originalIndex;
				jsonObj._SortedSequence = sortedIndex;
				return jsonObj;
			}),
			SoftBundles: sortedSoftBundles.map((hb, sortedIndex) => {
				const originalIndex = softBundles.indexOf(hb); // original position in XML
				const jsonObj = xmlToJson(hb);
				jsonObj._OriginalSequence = originalIndex;
				jsonObj._SortedSequence = sortedIndex;
				return jsonObj;
			}), //Lakshmi: Pick and mix start
			PickAndMix: sortedPickAndMixBundles.map((hb, sortedIndex) => {
				const originalIndex = softBundles.indexOf(hb); // original position in XML
				const jsonObj = xmlToJson(hb);
				jsonObj._OriginalSequence = originalIndex;
				jsonObj._SortedSequence = sortedIndex;
				return jsonObj;
			}),//Lakshmi: Pick and mix end
			HardBundleOffers: hardBundlesOffers.map((hb, index) => {
				const jsonObj = xmlToJson(hb);
				return jsonObj;
			}),
			SoftBundleOffers: softBundlesOffers.map((hb, index) => {
				const jsonObj = xmlToJson(hb);
				return jsonObj;
			}),
			//Kovid 02/12/2025: Added to retrieve offers for Pic&Mix
			PickAndMixOffers: pickNMixOffers.map((hb, index) => {
				const jsonObj = xmlToJson(hb);
				return jsonObj;
			})
		};
 
		// JSON with both sequence numbers
		console.log(JSON.stringify(hardBundlesJson, null, 2));
	}
	// Helper: convert XML element → JSON recursively
	function xmlToJson(element) {
		const obj = {};
		
		element.childNodes.forEach(node => {
			if (node.nodeType === 1) { // element node
				const key = node.nodeName;
				let value;
	 
				if (node.children.length > 0) {
					value = xmlToJson(node); // nested children
				} else {
					value = node.textContent.trim();
				}
	 
				// Handle repeated child tags (make them arrays)
				if (obj[key]) {
					if (!Array.isArray(obj[key])) {
						obj[key] = [obj[key]];
					}
					obj[key].push(value);
				} else {
					obj[key] = value;
				}
			}
		});
		return obj;
	}
	// Group by ParentRank
	function groupByParentRank(hardBundles) {
		const groups = {};
		hardBundles.forEach(item => {
			const rank = item.BundleParentRank || "0";
			if (!groups[rank]) groups[rank] = [];
			groups[rank].push(item);
		});
		return groups;
	}
	 
	// Group by MSISDN
	function groupByMSISDN(bundles) {
		const groups = {};
		bundles.forEach(item => {
			const msisdn = item.MSISDN || "Unknown";
			if (!groups[msisdn]) groups[msisdn] = [];
			groups[msisdn].push(item);
		});
		return groups;
	}
	 
	// Group by Rank inside MSISDN
	function groupByRank(bundles) {
		const groups = {};
		bundles.forEach(item => {
			const rank = item.Rank || "0";
			if (!groups[rank]) groups[rank] = [];
			groups[rank].push(item);
		});
		return groups;
	}
	function createBaseService(bundle) {
		return {
			Action: "Add",
			CartStatus: "addedToCart",
			Id: (bundle.MSISDN ? "Null" : "QLI-"+ Math.floor(1000 + Math.random() * 9000)),
			MSISDN: (bundle.MSISDN ? bundle.MSISDN : "New Service"),
			PropositionName: bundle.PropName || "",
			PropSAMId: bundle.PropSAMID || "",
			PlanItem: [],
			DeviceItem: [],
			SDItem: [],
			AccItem: [],
			AddonItem: [],
			offers: [],
			mspOffers: {}
		};
	}
	function removeHardBundle(cartJSON, tile, BundleCategory) {
		if (!cartJSON || !cartJSON.bundles[0]) {
			return cartJSON; // nothing to do
		}
	 
		const bundleId = tile.getAttribute("data-id");
		//const tileId = bundleId.slice(-1);
		const rankStr = bundleId.match(/\d+$/)?.[0]; 
			const tileId = rankStr ? Number(rankStr) : undefined;
			
		// Filter only bundles that are NOT the matching Hardbundle
		cartJSON.bundles[0].Bundle = cartJSON.bundles[0].Bundle || [];
		cartJSON.bundles[0].Bundle = cartJSON?.bundles[0]?.Bundle?.filter(bundle => {
			return !(bundle.BundleId == tileId && bundle.BundleCategory === BundleCategory);
		});
	 
		// If no bundles left, keep an empty array instead of null
		if (!(cartJSON.bundles.length)) {
			cartJSON.bundles.splice(0,1);
			cartJSON = JSON.parse(JSON.stringify(OriginalCartJSON()));
			cartJSON.bundles[0] = {};
			cartJSON.bundles[0].InteractionId = "";
			cartJSON.bundles[0].OrderID = OrderId;
			cartJSON.bundles[0].AgentId = LoginId;
			cartJSON.bundles[0].Action = "Add";
			cartJSON.bundles[0].MethodInvoked = "";
		}
	 
		//return cartJSON;
	}
	function buildCartJSON(tile, hardBundles, sTileSelect) {
		const tileId = tile.getAttribute("data-id");
		//const rank = tileId.slice(-1);
		
	 const rankStr = tileId.match(/\d+$/)?.[0]; 
			const rank = rankStr ? Number(rankStr) : undefined;
		const selectedBundles = hardBundles.filter(b =>b.BundleParentRank == rank);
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
			let existingBundle = existBundleJson?.find(b => b.BundleId == hb[0].BundleId && b.BundleCategory == hb[0].BundleCategory);
				
			if (sTileSelect === "Not Interested" && !existingBundle) {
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
			if (sTileSelect === "Select") {
				
				let Services = hb?.services || [];
				let service = Services.find(s => s.MSISDN === bundle.MSISDN);
				 
				if (!service) {
					service = createBaseService(bundle);
					Services.push(service);
				}
				
				var itemType = mapCategoryToItem(bundle.Category, bundle.SubCategory); 
				var hardBundleSKUs = bundle?.HardBundleSKUs;
				if(!Array.isArray(hardBundleSKUs))
					hardBundleSKUs = [hardBundleSKUs];
				const builtItem = createService(tile, itemType, bundle, hardBundleSKUs?.[0]);
				builtItem.Rank = bundle.Rank; // attach rank for distinction
				 
				// avoid duplicates
				if (!service[itemType].some(i => i.Rank === builtItem.Rank)) {
					service[itemType].push(builtItem);
				}
				 
				// === Add bundle only once into cartJSON ===
				let existingBundle = existBundleJson?.find(b => b.BundleId == hb[0].BundleId);
				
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
		});
	 
		return cartJSON;
	}
	function getDropdownValue(tile, selector, item, category, SKU0) {
		const el = tile.querySelector(selector);
		return el ? el.value : "";
	}
	 
	// Create device service with dropdown values
	function createDeviceService(tile, item, category, SKU0) {
		switch (category) {
			case "Handset":
			return {
					"Name": item.Label,
					"Type": "Device",
					"Category": item.Category,
					"Action": "Select",
					"Item_Code": SKU0.SKU,
					"UI_Capacity": SKU0.Storage, // dropdown
					"UI_Color": SKU0.Color,       // dropdown
					"DeviceTerm": item.ValidPaymentTerm,
					"OrigPrice": parseFloat(SKU0.SSJ_Price || 0).toFixed(2),
					"Discount": parseFloat(item.Discount_RewardValue || 0).toFixed(2),
					"DiscountPrice": Math.max(0,parseFloat(SKU0.SSJ_Price || 0) - parseFloat(item.Discount_RewardValue || 0)).toFixed(2),
					"TotalPrice": parseFloat(SKU0.TotalPrice || 0).toFixed(2),
					"SAMProductID":item.SAM_Product_ID || "NA",
					"OfferName": item.Discount_ProductName,
					"ItmBundleName":item.BundleName
			};
			case "Wearable":
			return {
					"Name": item.Label,
					"Type": "Secondary Device",
					"Category": item.Category,
					"Action": "Select",
					"Item_Code": SKU0.SKU,
					"UI_CaseSize": SKU0.CaseSize, // dropdown
					"Color": SKU0.Color,       // dropdown
					"UI_Band": SKU0.Band,       // dropdown
					"UI_BandSize": SKU0.BandSize,       // dropdown
					"DeviceTerm": item.ValidPaymentTerm,
					"OrigPrice": parseFloat(SKU0.SSJ_Price || 0).toFixed(2),
					"Discount": parseFloat(item.Discount_RewardValue || 0).toFixed(2),
					"DiscountPrice": Math.max(0,parseFloat(SKU0.SSJ_Price || 0) - parseFloat(item.Discount_RewardValue || 0)).toFixed(2),
					"TotalPrice": parseFloat(SKU0.TotalPrice || 0).toFixed(2),
					"SAMProductID":item.SAM_Product_ID || "NA",
					"OfferName": item.Discount_ProductName,
					"ItmBundleName":item.BundleName
			};
		}
	}
	 
	// Update service factory
	function createService(tile, category, item, SKU0) {
		switch (category) {
			case "PlanItem":
				return {
						"Name": item.Label,
						"Type": "Plan",
						"Category": item.Category,
						"Action": "Select",
						//"ProdIntegrationId": item.ProdIntegrationId,
						"OrigPrice": parseFloat(item.SSJ_Price || 0).toFixed(2),
						"Discount": parseFloat(item.Discount_RewardValue || 0).toFixed(2),
						"DiscountPrice": Math.max(0,parseFloat(item.SSJ_Price || 0) - parseFloat(item.Discount_RewardValue || 0)).toFixed(2),
						"OfferName": item.Discount_ProductName,
						"SAMProductID":item.SAM_Product_ID || "NA",
						"ItmBundleName":item.BundleName
				};
	 
			case "DeviceItem":
				return createDeviceService(tile, item, "Handset", SKU0);
			
			case "SDItem":
				return createDeviceService(tile, item, "Wearable", SKU0);
			case "AccItem":
				return {
					"Name": item.Label,
					"Type": "Accessory",
					"Category": item.Category,
					"Action": "Select",
					"Item_Code": SKU0.SKU,
					//"ProdIntegrationId": item.SKU,
					"OrigPrice": parseFloat(item.SSJ_Price || 0).toFixed(2),
					"Discount": parseFloat(item.Discount_RewardValue || 0).toFixed(2),
					"DiscountPrice": Math.max(0,parseFloat(item.SSJ_Price || 0) - parseFloat(item.Discount_RewardValue || 0)).toFixed(2),
					"TotalPrice": parseFloat(item.TotalPrice || 0).toFixed(2),
					"OfferName": item.Discount_ProductName,
					"SAMProductID":item.SAM_Product_ID || "NA",
					"ItmBundleName":item.BundleName
				};
	 
			case "AddonItem":
				return {
					"Name": item.Label,
					"Type": "Addon",
					"Category": item.Category,
					"Action": "Select",
					"Item_Code": "",
					//"ProdIntegrationId": item.ProdIntegrationId,
					"OrigPrice": parseFloat(item.SSJ_Price || 0).toFixed(2),
					"Discount": parseFloat(item.Discount_RewardValue || 0).toFixed(2),
					"DiscountPrice": Math.max(0,parseFloat(item.SSJ_Price || 0) - parseFloat(item.Discount_RewardValue || 0)).toFixed(2),
					"TotalPrice": parseFloat(item.TotalPrice || 0).toFixed(2),
					"OfferName": item.Discount_ProductName,
					"SAMProductID":item.SAM_Product_ID || "NA",
					"ItmBundleName":item.BundleName
				};
	 
			default:
				return {
					"Name": item.Label,
					"Type": item.Category,
					"Category": item.Category,
					"Action": "Select",
					//"ProdIntegrationId": item.ProdIntegrationId,
					"OrigPrice": parseFloat(item.SSJ_Price || 0).toFixed(2),
					"Discount": parseFloat(item.Discount_RewardValue || 0).toFixed(2),
					"DiscountPrice": Math.max(0,parseFloat(item.SSJ_Price || 0) - parseFloat(item.Discount_RewardValue || 0)).toFixed(2),
					"TotalPrice": parseFloat(item.TotalPrice || 0).toFixed(2),
					"OfferName": item.Discount_ProductName,
					"SAMProductID":item.SAM_Product_ID || "NA",
					"ItmBundleName":item.BundleName
				};
		}
	}
	function mapCategoryToItem(category, subcategory) {
		if (["plan"].includes(subcategory.toLowerCase())) {
			return "PlanItem";
		} 
		else if (["device", "handset", "modem"].includes(category.toLowerCase())) {
			return "DeviceItem";
		} 
		else if (["mobile add ons", "home internet add ons", "device add ons"].includes(category.toLowerCase())) {
			return "AddonItem";
		} 
		else if (["wearable"].includes(category.toLowerCase())) {
			return "SDItem";
		} 
		else if (["accessory"].includes(category.toLowerCase())) {
			return "AccItem";
		} 
		else {
			return "DeviceItem";
		}
    }
    function updateJsonDropdowns(cartJSON, pendingUpdates)
	{
		if (!cartJSON?.bundles) return cartJSON;
        pendingUpdates.forEach(update => {
			cartJSON.bundles[0].Bundle.forEach(bundle => {
			  bundle.services.forEach(service => {
				service.DeviceItem.forEach(device => {
				  // Check for match: msisdn, bundleId, category
				  let match =
					(service.MSISDN === update.MSISDN) &&
					(bundle.BundleId === update.BundleId) &&
					(device.Category === update.Category);
		 
				  if (match) {
					// Map values from pendingUpdates into device
					Object.keys(update).forEach(key => {
					  if (key !== "MSISDN" && key !== "BundleId" && key !== "Category") {
						device[key] = update[key];
					  }
					});
				  }
				});
				service.SDItem.forEach(device => {
				  // Check for match: msisdn, bundleId, category
				  let match =
					(service.MSISDN === update.MSISDN) &&
					(bundle.BundleId === update.BundleId) &&
					(device.Category === update.Category);
		 
				  if (match) {
					// Map values from pendingUpdates into device
					Object.keys(update).forEach(key => {
					  if (key !== "MSISDN" && key !== "BundleId" && key !== "Category") {
						device[key] = update[key];
					  }
					});
				  }
				});
			  });
			});
		});
	}
	function captureDropdownChange(dropdownElement, selectedValue) {
	  // find parent tile
	  let tile = dropdownElement.closest(".vha-ign-tile");
	  if (!tile) return;
	 
	  // nearest MSISDN
	  let msisdnElem = dropdownElement.closest(".vha-ign-msisdn-group")
						?.querySelector(".vha-ign-msisdn");
	  let msisdn = msisdnElem ? msisdnElem.textContent.trim() : null;
	 
	  // nearest productId
	  const selectedOption = Array.from(dropdownElement.options).find(opt => opt.value === selectedValue);
	  //let productElem = dropdownElement.closest("[data-product-id]");
	  let productId = selectedOption ? selectedOption.getAttribute("data-sku") : null;
	 
	  // category (like Device, Wearable, etc.)
	  let rankGroup = dropdownElement.closest(".vha-ign-rank-group");
	  let category = rankGroup?.querySelector(".vha-ign-bundle-row[data-cat]")?.getAttribute("data-cat");
	  //let category = categoryElem ? categoryElem.getAttribute("data-cat") : null;
	 
	  if (!msisdn || !productId) {
		console.warn("Could not find msisdn or productId for dropdown:", dropdownElement);
		return;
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
		  const tileId = tile.getAttribute("data-id");
		  const rankStr = tileId.match(/\d+$/)?.[0]; 
			//const rank = rankStr ? Number(rankStr) : undefined;
		pendingUpdates.push({
		  BundleId: rankStr,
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
	function updateJsonOffers(hardBundleOffers)
	{
		hardBundleOffers.forEach(offer => {
		  cartJSON.bundles[0].Bundle.forEach(bundle => {
			   if(bundle.BundleName === offer.BundleName){
			bundle.services.forEach(service => {
			  if (service.MSISDN === offer.MSISDN) {
				service.offers = service.offers || []; // ensure offers array exists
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
					Term: offer.ValidPaymentTerm,
					ItmBundleName:  offer.BundleName
				  };
				service.offers.push(filteredOffer);
			  }
			});
			   }
		  });
		}); 
	}
}