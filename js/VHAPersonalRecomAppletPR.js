if (typeof (SiebelAppFacade.VHAPersonalRecomAppletPR) === "undefined") {
 
    SiebelJS.Namespace("SiebelAppFacade.VHAPersonalRecomAppletPR");
     console.log("VHAPersonalRecomAppletPR Loaded");
	 var pendingUpdates = [];
    define("siebel/custom/VHAPersonalRecomAppletPR", ["siebel/phyrenderer", "siebel/custom/VHARecommendationTemplate", "siebel/custom/VHASoftRecommendationTemplate"],
        function () {
            SiebelAppFacade.VHAPersonalRecomAppletPR = (function () {
 
                // Constructor
                function VHAPersonalRecomAppletPR(pm) {
                    SiebelAppFacade.VHAPersonalRecomAppletPR.superclass.constructor.call(this, pm);
                }
 
                // Extend Physical Renderer
                SiebelJS.Extend(VHAPersonalRecomAppletPR, SiebelAppFacade.PhysicalRenderer);
 
                // Init - Called once during applet initialization
                VHAPersonalRecomAppletPR.prototype.Init = function () {
                    SiebelAppFacade.VHAPersonalRecomAppletPR.superclass.Init.apply(this, arguments);
					console.log("VHAPersonalRecomAppletPR Init Loaded");
                };
 
                // ShowUI - Responsible for rendering the UI
                VHAPersonalRecomAppletPR.prototype.ShowUI = function () {
                    SiebelAppFacade.VHAPersonalRecomAppletPR.superclass.ShowUI.apply(this, arguments);
					//Added here bcs soft bundle will be always visiable on load
					SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("VHA Pega Order More Details").SetFieldValue("Dynamic Soft Bundle", "true"); //added for 4582
                    SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("VHA Pega Order More Details").WriteRecord();			  
					console.log("VHAPersonalRecomAppletPR ShowUI Loaded");
					createPerRecommendationsDynamicHTML("page2");
					createPerRecommendationsOtherHTML("page2");
                };
 
                // BindEvents - For handling UI events
                VHAPersonalRecomAppletPR.prototype.BindEvents = function () {
                    SiebelAppFacade.VHAPersonalRecomAppletPR.superclass.BindEvents.apply(this, arguments);
					
					$(document).on("click",".vha-ign-percollapseimg",function(){
						$(this).addClass('VHAIGNDisplayNone');
						$(this).prev().removeClass('VHAIGNDisplayNone');
						var section = document.querySelector('.vha-ign-recom-sec-header');
						section.classList.add('VHAIGNDisplayNone');
						var section1 = document.querySelector('.vha-ign-recom-section');
						section1.classList.add('VHAIGNDisplayNone');
						var section2 = document.querySelector('.vha-ign-recom-section-other');
						section2.classList.add('VHAIGNDisplayNone');
					});
					$(document).on("click",".vha-ign-perexpimg",function(){
						$(this).addClass('VHAIGNDisplayNone');
						$(this).next().removeClass('VHAIGNDisplayNone');
						document.querySelector('.vha-ign-recom-bun-other').classList.remove('active');
						document.querySelector('.vha-ign-recom-bun-dynamic').classList.add('active');
						var section = document.querySelector('.vha-ign-recom-sec-header');
						section.classList.remove('VHAIGNDisplayNone');
						var section1 = document.querySelector('.vha-ign-recom-section');
						section1.classList.remove('VHAIGNDisplayNone');
						var section2 = document.querySelector('.vha-ign-recom-section-other');
						section2.classList.add('VHAIGNDisplayNone');
					});
					$(document).on("click",".vha-ign-recom-bun-dynamic",function(){
						SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("VHA Pega Order More Details").SetFieldValue("Dynamic Soft Bundle", "true"); //added for 4582
                        SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("VHA Pega Order More Details").WriteRecord();
						$(this).addClass('active');
						$(this).next().removeClass('active');
						//document.querySelector('.vha-ign-recom-section').show();
						document.querySelector('.vha-ign-recom-section-other').classList.add('VHAIGNDisplayNone');
						document.querySelector('.vha-ign-recom-section').classList.remove('VHAIGNDisplayNone');
						
					});
					$(document).on("click",".vha-ign-recom-bun-other",function(){
						SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("VHA Pega Order More Details").SetFieldValue("Hard Bundle", "true"); //added for 4582
                        SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("VHA Pega Order More Details").WriteRecord();
						$(this).addClass('active');
						$(this).prev().removeClass('active');
						document.querySelector('.vha-ign-recom-section').classList.add('VHAIGNDisplayNone');
						document.querySelector('.vha-ign-recom-section-other').classList.remove('VHAIGNDisplayNone');
						// Stock Check - Get Product Ids of each Tile Category wise
						const sCatProductIds = getTileProductIds();
						for (const [cat, ids] of Object.entries(sCatProductIds)) {
						  window[`${cat}Ids`] = ids;
						  callStockCheckWorkflow(cat, ids);
						}
						
					});
					let currentIndex = 0;
					const itemsPerPage = 3;
					const tiles = document.querySelectorAll(".vha-ign-tile");
					const track = document.getElementById("carousel-track");
					const container = document.querySelector(".vha-ign-carousel-container"); // wrapper div
					document.getElementById("next").addEventListener("click", () => {
					  if (currentIndex < tiles.length - itemsPerPage) {
						currentIndex += itemsPerPage;
						if (currentIndex > tiles.length - itemsPerPage) {
						  currentIndex = tiles.length - itemsPerPage;
						}
						updateCarousel(tiles,track,container,currentIndex,itemsPerPage);
					  }
					});
					 
					document.getElementById("prev").addEventListener("click", () => {
					  if (currentIndex > 0) {
						currentIndex -= itemsPerPage;
						if (currentIndex < 0) currentIndex = 0;
						updateCarousel(tiles,track,container,currentIndex,itemsPerPage);
					  }
					});

					document.querySelectorAll(".devicedrpdwn").forEach(select => {
					  select.addEventListener("change", function (event) {
						if (this.value) {
						  this.classList.add("selected"); // grey after selection
						} else {
						  this.classList.remove("selected");
						}
						// Then call the main handler function
						const dropdownElement = document.getElementById(this.id);
						//var sSoftdrpdwn = dropdownElement.closest(".vha-ign-bundlesoft-details-section");
						
						if(document.querySelector('.vha-ign-recom-bun-dynamic').classList.contains('active'))
						{
							if(dropdownElement && dropdownElement.id === "paymentTerm")
							{
								handleSoftTermDropdownChange(this, event);
								captureSoftDropdownChange(dropdownElement, this.value);
							}
							else
							{
								handleSoftDropdownChange(this, event);
								captureSoftDropdownChange(dropdownElement, this.value);
								// Stock Check - Get Product Ids of each Tile Category wise
								const sCatProductIds = getSoftTileProductIds();
								for (const [cat, ids] of Object.entries(sCatProductIds)) {
								  window[`${cat}Ids`] = ids;
								  callStockCheckWorkflow(cat, ids);
								}
							}
						}
						else if(document.querySelector('.vha-ign-recom-bun-other').classList.contains('active'))
						{
							handleDropdownChange(this, event);
							captureDropdownChange(dropdownElement, this.value);
							// Stock Check - Get Product Ids of each Tile Category wise
							const sCatProductIds = getTileProductIds();
							for (const [cat, ids] of Object.entries(sCatProductIds)) {
							  window[`${cat}Ids`] = ids;
							  callStockCheckWorkflow(cat, ids);
							}
						}
						//console.log(sCatProductIds);
					  });
					});
					document.getElementById("carousel-track").addEventListener("click", function(event) {
						
						// find the parent tile
							const tile = event.target.closest(".vha-ign-tile");
							const selectBtn = tile.querySelector(".other-select");
							const niBtn = tile.querySelector(".other-NI");
					  if (event.target.classList.contains("other-select"))
					  {
							if (tile) {
							  const tileId = tile.getAttribute("data-id"); // e.g., "BPRank1"
							  console.log("Button clicked in tile:", tileId);
						 
							  const sCatProductIds = getTileProductIds();
							  for (const [cat, ids] of Object.entries(sCatProductIds)) {
								window[`${cat}Ids`] = ids;
								callStockCheckWorkflow(cat, ids);
							  }
							//console.log("Tile Product IDs:", sCatProductIds);
						    }
							const carouselTrack = event.target.closest(".vha-ign-carousel-track");
						 
							// check if any tile in this carousel already has a selected button
							const alreadySelected = carouselTrack.querySelector(".other-select.selected");
						 
							if (alreadySelected && alreadySelected !== event.target) {
							  alert("Kindly, Select only one hard bundle.");
							  return;
							}
						 
							// Toggle select/deselect
							if (event.target.classList.contains("selected")) {
							  // Deselect
							  event.target.classList.remove("selected");
							  event.target.style.backgroundColor = "#fff";
							  event.target.textContent = "Select";
							  removeHardBundle(cartJSON, tile, "HardBundle");
							  $(".vha-ign-UpdateCart").prop("disabled",true);
							  $("#vha-msg-ln").removeClass("vha-ign-forceHide").addClass("vha-ign-forceHide");
							} 
							else {
							  // Select
							  var sTileSelect = "Select";
							  event.target.classList.add("selected");
							  event.target.style.backgroundColor = "#F0F2F5";
							  event.target.textContent = "Selected";
							  removeHardBundle(cartJSON, tile, "HardBundle");
							  buildCartJSON(tile, hardBundlesJson.HardBundles, sTileSelect);
							  updateJsonOffers(hardBundlesJson.HardBundleOffers);
							  updateJsonDropdowns(cartJSON, pendingUpdates);
							   //  Deselect NI if active
							  niBtn.classList.remove("selected");
							  niBtn.style.backgroundColor = "#fff";
							  niBtn.textContent = "Not Interested";
							  $(".vha-ign-UpdateCart").prop("disabled",false);
							  $("#vha-msg-ln").removeClass("vha-ign-forceHide").addClass("vha-ign-forceHide");
							}
					  }
					  if (event.target.classList.contains("other-NI")) 
					  {
						 if (niBtn.classList.contains("selected")) {
						  // Deselect NI
						  niBtn.classList.remove("selected");
						  niBtn.style.backgroundColor = "#fff";
						  niBtn.textContent = "Not Interested";
						  removeHardBundle(cartJSON, tile, "HardBundle");
						} else {
						  // Select NI
						  var sTileSelect = "Not Interested";
						  niBtn.classList.add("selected");
						  niBtn.style.backgroundColor = "#F0F2F5";
						  niBtn.textContent = "Not Interested";
					 
						  // Deselect Select if active
						  selectBtn.classList.remove("selected");
						  selectBtn.style.backgroundColor = "#fff";
						  selectBtn.textContent = "Select";
						  removeHardBundle(cartJSON, tile, "HardBundle");
						  buildCartJSON(tile, hardBundlesJson.HardBundles, sTileSelect);
						  //updateJsonOffers(hardBundlesJson.HardBundleOffers);
						}
					  }
					  var cartJsonString = JSON.stringify(cartJSON);
					  var cartJsonObj = JSON.parse(cartJsonString);
					  console.log(cartJsonObj.bundles[0]);
					});

					//soft bundle
					document.querySelectorAll('.vha-ign-recom-sub-border .other-NI,.vha-ign-recom-sub-border .other-select').forEach(btn =>{
						btn.addEventListener('click', (e) => {
						   const btnEL = e.target;
						   const bundleRank=btnEL.dataset.id;
						   const bundleName=btnEL.dataset.name;
						   const ServiceId=btnEL.closest('.vha-ign-msisdn-group');
						   const tile=btnEL.closest('.vha-ign-recom-item');
						   const ProductDiv=btnEL.closest('.vha-ign-rank-group');
						   const ProdRank = btnEL.dataset.rank
						   const productId=btnEL.dataset.productId;
						   const category =btnEL.dataset.cat;
						   const Prod_sam_id =btnEL.dataset.samId;

						   const isSelect = btnEL.classList.contains('other-select');
						   const action = isSelect ? 'Select' : 'Not Interested';

						   //pair 

						   const selectbtn=ProductDiv.querySelector('.other-select');
						   const NotIntBtn=ProductDiv.querySelector('.other-NI');

						   const isAlreadyActive = btnEL.classList.contains( isSelect ? 'selected' : 'not-interested');
						   const selectbtnActive= selectbtn.classList.contains('selected');
						   const NotIntbtnActive= NotIntBtn.classList.contains('not-interested');
						   if(selectbtn){selectbtn.classList.remove('selected'); selectbtn.textContent = "Select";};
						   if(NotIntBtn)NotIntBtn.classList.remove('not-interested');
						   if(selectbtnActive || NotIntbtnActive) removeItemFromCartJSON(cartJSON, bundleName, Prod_sam_id, productId, category,"SoftBundle");	
						   if(isAlreadyActive){
							 
							 /*if(countSelectedInBundle(bundleId) <= 0){
							 removeHardBundle(cartJSON, tile, "SoftBundle");
							 */
							removeItemFromCartJSON(cartJSON, bundleName, Prod_sam_id, productId, category,"SoftBundle");
							updateSelectSoftBundleTotalPrice(cartJSON); //Shital-08-01-2026 reprice issue on deselection					 
							 
						   }else{
							if(isSelect){
								let sTileSelect = "Mix";
								let ItemSelect = "Select";
								selectbtn?.classList.add('selected');
								selectbtn.textContent = "Selected";
								buildSoftCartJSON(tile,bundleName, hardBundlesJson.SoftBundles, sTileSelect, productId,ItemSelect,Prod_sam_id);
								//updateJsonSoftOffers(hardBundlesJson.SoftBundleOffers);
								updateJsonDropdowns(cartJSON, pendingUpdates);
								updateSelectSoftBundleTotalPrice(cartJSON);
								const sCatProductIds = getSoftTileProductIds();
								for (const [cat, ids] of Object.entries(sCatProductIds)) {
								  window[`${cat}Ids`] = ids;
								  callStockCheckWorkflow(cat, ids);
							}
								
							}
							 else {
								 let sTileSelect = "Mix";
								let ItemSelect = "Not Interested";
								 NotIntBtn?.classList.add('not-interested');
								 buildSoftCartJSON(tile,bundleName, hardBundlesJson.SoftBundles, sTileSelect, productId,ItemSelect,Prod_sam_id);
								 updateJsonDropdowns(cartJSON, pendingUpdates);
								 updateSelectSoftBundleTotalPrice(cartJSON);
							 }
							  $(".vha-ign-UpdateCart").prop("disabled",false);
							  $("#vha-msg-ln").removeClass("vha-ign-forceHide").addClass("vha-ign-forceHide");  

						   }
					  });
				});
				const SoftBundleButton = document.querySelector('.vha-ign-recom-btn-section');
				const allrecomItems = document.querySelectorAll('.vha-ign-recom-item');
				SoftBundleButton.addEventListener('click', (e) => {
				  const clickedDiv = e.target.closest('.vha-ign-recom-btn-section > div');
				  const allSelectBtns = $('.vha-ign-bundle-details .other-select');
				  const allNotInterestedBtns = $('.vha-ign-bundle-details .other-NI');
				  if (!clickedDiv) return;
				 
				  if (clickedDiv.classList.contains('vha-ign-recom-select-all-soft')) 
				  {
					const selectAllBtn = $('.vha-ign-recom-select-all-soft > button');
					const niAllBtn = $('.vha-ign-recom-Nselect-all-soft > button');
				 
					// Toggle the "Select All" button state
					if (selectAllBtn.hasClass('selected')) 
					{
					  // Deselect
					  allSelectBtns.prop('disabled', false);
					  allNotInterestedBtns.prop('disabled', false);
					  
					  allSelectBtns.removeClass('selected');
					  allSelectBtns.css('backgroundcolor', '#fff');
					  allSelectBtns.text("Select");
					  allNotInterestedBtns.removeClass('not-interested');
					  allNotInterestedBtns.css('backgroundcolor', '#fff');
					  
					  allSelectBtns.css('opacity', '1');
					  allNotInterestedBtns.css('opacity', '1');
					  selectAllBtn.removeClass('selected');
					  selectAllBtn[0].style.backgroundColor = "#fff";
				 
					  // Remove SelectAll entry from cartJSON
					  const sBundles = cartJSON?.bundles?.[0]?.Bundle || [];
					  cartJSON.bundles[0].Bundle = sBundles.filter(
						b => (b.BundleSelection !== "Select All" && b.BundleSelection !== "Mix")
					  );
					  const selectAmt = document.querySelector('.selectAmt');
						if(selectAmt)
							selectAmt.textContent = `0.00`;//Shital-08-01-2026 removed doller to resolve double doller issue 
					} 
					else 
					{
					  // Select
					  selectAllBtn.addClass('selected');
					  niAllBtn[0].style.backgroundColor = "#fff";
					  selectAllBtn[0].style.backgroundColor = "#F0F2F5";
					  allSelectBtns.text("Selected");
					  allSelectBtns.prop('disabled', true);
					  allNotInterestedBtns.prop('disabled', true);
					  
					  allSelectBtns.addClass('selected');
					  allSelectBtns.css('backgroundcolor', '#F0F2F5');
					  allNotInterestedBtns.removeClass('not-interested');
					  allNotInterestedBtns.css('backgroundcolor', '#fff');
					  
					  allSelectBtns.css('opacity', '0.6');
					  allNotInterestedBtns.css('opacity', '0.6');
					  niAllBtn.removeClass('not-interested');
				 
					  // Remove any NIAll entry to avoid conflict
					  const sBundles = cartJSON?.bundles?.[0]?.Bundle || [];
					  cartJSON.bundles[0].Bundle = sBundles.filter(
						b => (b.BundleSelection !== "Not Interested All" && b.BundleSelection !== "Mix")
					  );
				     
					  // Add SelectAll entry
					  hardBundlesJson.SoftBundles.forEach(bundle => {
						if (bundle.SAM_Product_ID || bundle.AssociatedProductIDs) {
						  // Call your buildSoftCartJSON function for each
							buildSoftCartJSON(bundle.BundleParentRank, bundle.BundleName, bundle, "Select All", "", "Select", bundle.SAM_Product_ID);
						}
					  });
					  updateJsonDropdowns(cartJSON, pendingUpdates);
					  let origTotal = 0;
					  let discTotal = 0;
					  allrecomItems.forEach(item => {
						//if (!tile) return;
		 
						 // Collect all secondary prices inside this tile
						const origEls = item.querySelectorAll(".vha-ign-sec-orig-price");
						const discEls = item.querySelectorAll(".vha-ign-sec-disc-price");
						
					 
						origEls.forEach(el => {
						  origTotal += parseFloat(el.textContent.replace(/[^0-9.]/g, "")) || 0;
						});
					 
						discEls.forEach(el => {
						  discTotal += parseFloat(el.textContent.replace(/[^0-9.]/g, "")) || 0;
						});
					  });
					  // Update header section in the tile
						//const origPri = document.querySelector(".totorigPrice");
						//const discPri = document.querySelector(".totdiscPrice");
					 
						//if (origPri) origPri.innerHTML = `<span class="doller">$</span>${origTotal.toFixed(2)}`;
						//if (discPri) discPri.innerHTML = `<span class="doller">$</span>${discTotal.toFixed(2)}`;
						const selectAmt = document.querySelector('.selectAmt');
						if(selectAmt)
							selectAmt.textContent = `${discTotal.toFixed(2)}`;//Shital-08-01-2026 removed doller to resolve double doller issue 
						const sCatProductIds = getSoftTileProductIds();
						for (const [cat, ids] of Object.entries(sCatProductIds)) {
						  window[`${cat}Ids`] = ids;
						  callStockCheckWorkflow(cat, ids);
						}
					}
					$(".vha-ign-UpdateCart").prop("disabled",false);
				    $("#vha-msg-ln").removeClass("vha-ign-forceHide").addClass("vha-ign-forceHide");
				  }
				  else if (clickedDiv.classList.contains('vha-ign-recom-Nselect-all-soft')) 
				  {
					const niAllBtn = $('.vha-ign-recom-Nselect-all-soft > button');
					const selectAllBtn = $('.vha-ign-recom-select-all-soft > button');
				 
					// Toggle the "Not Interested All" button state
					if (niAllBtn.hasClass('not-interested')) {
					  // Deselect
					  allSelectBtns.prop('disabled', false);
					  allSelectBtns.removeClass('selected');
					  allSelectBtns.css('backgroundcolor', '#fff');
					  
				      allNotInterestedBtns.prop('disabled', false);
					  allNotInterestedBtns.removeClass('not-interested');
					  allNotInterestedBtns.css('backgroundcolor', '#fff');
					  
					  allSelectBtns.css('opacity', '1');
					  allNotInterestedBtns.css('opacity', '1');
					  niAllBtn.removeClass('not-interested');
				      niAllBtn[0].style.backgroundColor = "#fff";
					  // Remove NIAll entry from cartJSON
					  const sBundles = cartJSON?.bundles?.[0]?.Bundle || [];
					  cartJSON.bundles[0].Bundle = sBundles.filter(
						b => (b.BundleSelection !== "Not Interested All" && b.BundleSelection !== "Mix")
					  );
					  const selectAmt = document.querySelector('.selectAmt');
						if(selectAmt)
							selectAmt.textContent = `0.00`;//Shital-08-01-2026 removed doller to resolve double doller issue 
					} 
					else {
					  // Select
					  allSelectBtns.prop('disabled', true);
					  allNotInterestedBtns.prop('disabled', true);
					  
					  allNotInterestedBtns.addClass('not-interested');
					  allNotInterestedBtns.css('backgroundcolor', '#F0F2F5');
					  allSelectBtns.removeClass('selected');
					  allSelectBtns.css('backgroundcolor', '#fff');
					  allSelectBtns.text("Select");	//Shital-08-01-2026 Added to change test from selected to select on click of allNotInterestedBtns
					  
					  allSelectBtns.css('opacity', '0.6');
					  allNotInterestedBtns.css('opacity', '0.6');
					  
					  niAllBtn.addClass('not-interested');
					  selectAllBtn[0].style.backgroundColor = "#fff";
					  niAllBtn[0].style.backgroundColor = "#F0F2F5";
					  selectAllBtn.removeClass('selected');
				 
					  // Remove any SelectAll entry to avoid conflict
					  const sBundles = cartJSON?.bundles?.[0]?.Bundle || [];
					  cartJSON.bundles[0].Bundle = sBundles.filter(
						b => (b.BundleSelection !== "Select All" && b.BundleSelection !== "Mix")
					  );
				 
					  // Add NIAll entry
					  hardBundlesJson.SoftBundles.forEach(bundle => {
						if (bundle.SAM_Product_ID || bundle.AssociatedProductIDs) {
						  // Call your buildSoftCartJSON function for each
						  buildSoftCartJSON(bundle.BundleParentRank, bundle.BundleName, bundle, "Not Interested All", "", "Not Interested", bundle.SAM_Product_ID);
						}
					  });
					  //updateJsonDropdowns(cartJSON, pendingUpdates);
					  //const origPri = document.querySelector(".totorigPrice");
						//const discPri = document.querySelector(".totdiscPrice");
					 
						//if (origPri) origPri.innerHTML = `<span class="doller">$</span>0.00`;
						//if (discPri) discPri.innerHTML = `<span class="doller">$</span>0.00`;
						const selectAmt = document.querySelector('.selectAmt');
						if(selectAmt)
							selectAmt.textContent = `0.00`;//Shital-08-01-2026 removed doller to resolve double doller issue
					}
					$(".vha-ign-UpdateCart").prop("disabled",false);
					$("#vha-msg-ln").removeClass("vha-ign-forceHide").addClass("vha-ign-forceHide");
				  }
				});																					 
                };
 
                // EndLife - Clean up resources
                VHAPersonalRecomAppletPR.prototype.EndLife = function () {
                    console.log("VHAPersonalRecomAppletPR EndLife called");
                    SiebelAppFacade.VHAPersonalRecomAppletPR.superclass.EndLife.apply(this, arguments);
                };
 
                return VHAPersonalRecomAppletPR;
            }());
            return "SiebelAppFacade.VHAPersonalRecomAppletPR";
        });
}