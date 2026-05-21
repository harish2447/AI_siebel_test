if (typeof(SiebelAppFacade.VHASSJPropositionViewPR) === "undefined") {

    SiebelJS.Namespace("SiebelAppFacade.VHASSJPropositionViewPR");
    define("siebel/custom/VHASSJPropositionViewPR", ["siebel/viewpr"],
        function() {
            SiebelAppFacade.VHASSJPropositionViewPR = (function() {

                function VHASSJPropositionViewPR(pm) {
                    SiebelAppFacade.VHASSJPropositionViewPR.superclass.constructor.apply(this, arguments);
                }

                SiebelJS.Extend(VHASSJPropositionViewPR, SiebelAppFacade.ViewPR);

                let VhaCheckStore_Cur_Page = 1;
                let VhaCheckStore_Per_Page = 5;
                let checkstoredata = [];
                let productCode = "";
                var selectedRecord;

                function updateRadioLabel() {
                    var $section = $("h4:contains('Number porting')").parent().find(".FormItemVertical");
                    var $radios = $section.find("input[type='radio']");
                    $radios.each(function(index) {
                        const $radio = $(this);
                        var area = $radio.attr("aria-label");
                        var name = $radio.attr("name");
                        var id = name + "_" + area;
                        if (area == "No")
                            $radio.parent().find("[id='" + id + "']").text("New MSISDN");
                        else if (area == "Yes - Postpay")
                            $radio.parent().find("[id='" + id + "']").text("Port In");
                        else {
                            $radio.hide();
                            $radio.parent().find("[id='" + id + "']").hide();
                        }
                    });
                }

                function ReseverestorestockUI() {
                    $("body").append(`<div class="vha-ssjful-check-str-popup-overlay">
					<div class="vha-ssjful-check-str-popup-content">
					<div class="vha-ssjful-pop-header">
					<div class="vha-ssjful-check-str-popup-title">Reserve store stock</div>
					<span class="vha-ssjful-check-str-popup-close-icon">X</span>
					</div>
					<hr>
					<div class="vha-ssjful-check-str-popup-body">
					<div class="vha-ssjful-check-str-popup-device"></div>
					<div class="d-flex align-items-center">
					<label class="vha-ssjful-check-str-popup-label">Search store options</label>
					<input type="text" class="vha-ssjful-check-str-popup-input ui-autocomplete-input" placeholder="Suburb or postcode" value="">
					<div class="vha-ssjful-check-str-popup-checkbox">
					<input type="checkbox" id="vha-ssjful-check-str-popup-coverage">
					<label for="vha-ssjful-check-str-popup-coverage">Same as coverage check</label>
					</div>
					</div>
					<table class="vha-ssjful-check-str-popup-table">
					<thead>
					<tr>
					<th class="vha-ssjful-check-str-radioSelector-hdr"></th>
					<th>Store name</th>
					<th>Store code</th>
					<th>Device availability</th>
					<th>Store working Hours</th>
					<th>Store address</th>
					</tr>
					</thead>
					<tbody></tbody>
					</table>

					<div class="vha-ssjful-check-str-popup-pagination">
					<div class="vha-ssjful-check-str-popup-pagination-info"></div>
					<div class="vha-ssjful-check-str-popup-pagination-controls">
					<button class="vha-ssjful-check-str-popup-prev">&lt;</button>
					<button class="vha-ssjful-check-str-popup-next">&gt;</button>
					</div>
					</div>
					</div>
					<hr>
					
					<div class="vha-ssjful-check-str-popup-actions">
					  <button class="vha-ssjful-check-str-popup-close-btn">Cancel</button>
					  <button class="vha-ssjful-check-str-popup-confirm-btn" disabled = "disabled">Confirm store reservation</button>
					</div>
					</div>
					</div>
					`);
                }

                function checkstocktable(latitude, longitude) {
                    let fullValue = $('.vha-ssjful-check-str-popup-input').val();
                    let postcode = (fullValue || "").replace(/\D/g, '');

                    SiebelApp.S_App.SetProfileAttr("SKUCd", productCode);
                    SiebelApp.S_App.SetProfileAttr("StorePostCd", postcode);
                    //Marvin : Added for CM-6229
                    SiebelApp.S_App.SetProfileAttr("Longitude", longitude);
                    SiebelApp.S_App.SetProfileAttr("Latitude", latitude);

                    var ser = SiebelApp.S_App.GetService("VF BS Process Manager");
                    var psInp = SiebelApp.S_App.NewPropertySet();
                    psInp.SetProperty("Service Name", "VHA Search Store VBC BS");
                    psInp.SetProperty("Business Component Name", "VHA Search Store VBC");
                    psInp.SetProperty("Method Name", "Query");
                    var Output = ser.InvokeMethod("Run Process", psInp);
                    if (Output.GetChildByType('ResultSet')) {
                        checkstoredata = Output.GetChildByType('ResultSet').childArray;
                        renderTable(1);
                    }
                }

                function renderTable(page = 1) {
                    VhaCheckStore_Cur_Page = page;
                    const start = (page - 1) * VhaCheckStore_Per_Page;
                    const end = start + VhaCheckStore_Per_Page;
                    const pageData = checkstoredata.slice(start, end);

                    const $modal = $('.vha-ssjful-check-str-popup-overlay');
                    const $tbody = $modal.find('.vha-ssjful-check-str-popup-table tbody');
                    $tbody.empty();

                    pageData.forEach((obj, index) => {
                        let row = obj.propArray;
                        $tbody.append(`
							<tr rownum = "` + index + `" >
							<td>
							<input type="radio" name="store-selector" value="` + index + `" aria-label="" />
							</td>
							  <td>${row['Store Business Name']}</td>
							  <td>${row['Store Code']}</td>
							  <td>${row['Device Availability']}</td>
							  <td tabindex="0" class="vha-ssjful-check-str-popup-hours" title="${row['Trading Hours']}">${row['Trading Hours']}</td>
							  <td>${row['Store Address']}</td>
							</tr>
						  `);
                    });

                    $modal.find('.vha-ssjful-check-str-popup-table').show();
                    $modal.find('.vha-ssjful-check-str-popup-pagination-controls').show();
                    $modal.find('.vha-ssjful-check-str-popup-confirm-btn').prop('disabled', true);

                    const total = checkstoredata.length;
                    const showingStart = start + 1;
                    const showingEnd = Math.min(end, total);

                    $modal.find('.vha-ssjful-check-str-popup-pagination-info').text(`${showingStart}-${showingEnd} of ${total} items`);
                    $modal.find('.vha-ssjful-check-str-popup-prev').prop('disabled', page === 1);
                    $modal.find('.vha-ssjful-check-str-popup-next').prop('disabled', end >= total);

                    //Radio selection
                    $(".vha-ssjful-check-str-popup-table tbody td input[type='radio']").off('change').on('change', function() {
                        $modal.find('.vha-ssjful-check-str-popup-confirm-btn').prop('disabled', false);
                    });

                }

                VHASSJPropositionViewPR.prototype.Init = function() {
                    SiebelAppFacade.VHASSJPropositionViewPR.superclass.Init.apply(this, arguments);
                }

                VHASSJPropositionViewPR.prototype.ShowUI = function() {

                    SiebelAppFacade.VHASSJPropositionViewPR.superclass.ShowUI.apply(this, arguments);

                    ReseverestorestockUI();
                    updateRadioLabel();

                    const $modal = $('.vha-ssjful-check-str-popup-overlay');

                    $(".siebui-applet-buttons").hide();
                    $("#s_6_1_37_0_Ctrl").hide();
                    $(".s_6_1_43_0").hide();


                    var pm = SiebelApp.S_App.GetActiveView().GetAppletMap()["VF Parent List Dfa Applet"].GetPModel();
                    $("#" + pm.Get("GetFullId")).hide();
                    var pm = SiebelApp.S_App.GetActiveView().GetAppletMap()["VF Salesperson Edit Applet - TBUI"].GetPModel();
                    $("#" + pm.Get("GetFullId")).hide();
                    // Add code here that should happen after default processing
                    var Accapp = SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Accessories List Applet TBUI"].GetPModel();
                    var ssjprop = SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Store Reservations Applet TBUI"].GetPModel();

                    $(".PropositionContainerEditApplet").show();
                    $("#" + Accapp.Get("GetFullId")).hide();
                    $("#" + ssjprop.Get("GetFullId")).hide();


                    $(".vha-sfj-Propbtns button").off("click").on("click", function() {
                        var buttonaria = $(this).find("span").text();
                        var Accapp = SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Accessories List Applet TBUI"].GetPModel();
                        var ssjprop = SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Store Reservations Applet TBUI"].GetPModel();

                        if (buttonaria == "Device & SIM") {
                            $(".PropositionContainerEditApplet").show();
                            $("#" + Accapp.Get("GetFullId")).hide();
                            $("#" + ssjprop.Get("GetFullId")).hide();
                        } else {
                            $(".PropositionContainerEditApplet").hide();
                            $("#" + Accapp.Get("GetFullId")).show();
                            $("#" + ssjprop.Get("GetFullId")).hide();

                            if (!self._accessoriesInvoked) {
                                var parentPM = SiebelApp.S_App.GetActiveView().GetAppletMap()["VFDFA Line Item Form Apple Propt"].GetPModel();
                                parentPM.ExecuteMethod("InvokeMethod", "Accessories");
                                self._accessoriesInvoked = true;
                            }
                            SiebelApp.S_App.GetActiveView().GetAppletMap()["VHA SSJ Accessories List Applet TBUI"].InvokeMethod("RefreshBusComp");

                            var accApplet = SiebelApp.S_App.GetActiveView().GetApplet("VHA SSJ Accessories List Applet TBUI");
                            if (accApplet) {
                                accApplet.Refresh();
                            }
                        }
                    });

                    $(".vha-rncbtns button").off("click").on("click", function() {
                        $('.vha-ssjful-check-str-popup-input').val('');
                        $modal.find('.vha-ssjful-check-str-popup-confirm-btn').prop('disabled', true);
                        deviceDetails = "IPhone 16 Pro";
                        $modal.find('.vha-ssjful-check-str-popup-device').text(deviceDetails); //Marvin: Updated for CM-5582  
                        $modal.show();
                    });

                    //Close button
                    $modal.find('.vha-ssjful-check-str-popup-close-icon, .vha-ssjful-check-str-popup-close-btn').on('click', function() {
                        $modal.hide();
                        $modal.find('.vha-ssjful-check-str-popup-table').hide();
                        $modal.find('.vha-ssjful-check-str-popup-pagination-controls').hide();
                        $modal.find('.vha-ssjful-check-str-popup-pagination-info').text('');
                    });

                    //Confirm Reservation button
                    $modal.find('.vha-ssjful-check-str-popup-confirm-btn').on('click', function() {
                        $modal.hide();
                        $modal.find('.vha-ssjful-check-str-popup-table').hide();
                        $modal.find('.vha-ssjful-check-str-popup-pagination-controls').hide();
                        $modal.find('.vha-ssjful-check-str-popup-pagination-info').text('');

                        var $selectedRadio = $modal.find('input[name="store-selector"]:checked');
                        var selectedValue = $selectedRadio.val();
                        var $row = $selectedRadio.closest('tr');
                        var itemId = SiebelApp.S_App.GetActiveView().GetActiveApplet().GetBusComp().GetFieldValue("Id");

                        selectedRecord = SiebelApp.S_App.NewPropertySet();
                        selectedRecord.SetProperty("Id", itemId);
                        selectedRecord.SetProperty("ProductName", "Iphone60");
                        selectedRecord.SetProperty("storeName", $row.find('td').eq(1).text().trim());
                        selectedRecord.SetProperty("storeCode", $row.find('td').eq(2).text().trim());
                        selectedRecord.SetProperty("deviceAvailability", $row.find('td').eq(3).text().trim());
                        selectedRecord.SetProperty("tradingHours", $row.find('td').eq(4).text().trim());
                        selectedRecord.SetProperty("storeAddress", $row.find('td').eq(5).text().trim());

                        //Create record in applet
                        var Options = {};
                        var out = SiebelApp.S_App.NewPropertySet();
                        out = VHAAppUtilities.CallBS("VHA SSJ Generic Utility Service", "createReservationRecord", selectedRecord, Options);
                    });


                    //Previous button
                    $modal.find('.vha-scj-check-str-popup-prev').on('click', function() {
                        if (VhaCheckStore_Cur_Page > 1)
                            renderTable(VhaCheckStore_Cur_Page - 1);
                    });

                    //Next button
                    $modal.find('.vha-scj-check-str-popup-next').on('click', function() {
                        const totalPages = Math.ceil(checkstoredata.length / VhaCheckStore_Per_Page);
                        if (VhaCheckStore_Cur_Page < totalPages)
                            renderTable(VhaCheckStore_Cur_Page + 1);
                    });

                    //hours keypress
                    $modal.on('keydown', '.vha-scj-check-str-popup-hours', function(e) {
                        if (e.key === 'ArrowRight') {
                            this.scrollLeft += 20;
                        } else if (e.key === 'ArrowLeft') {
                            this.scrollLeft -= 20;
                        }
                    });

                    // check store stock input
                    $(".vha-ssjful-check-str-popup-input").on("input", function() {
                        if ($(this).data("ui-autocomplete"))
                            return;

                        $(this).autocomplete({
                            minLength: 4,
                            source: function(request, response) {
                                try {
                                    var inputVal = request.term;
                                    var isNumeric = /^\d+$/.test(inputVal);

                                    var ser = SiebelApp.S_App.GetService("Workflow Process Manager");
                                    var Inputs = SiebelApp.S_App.NewPropertySet();
                                    Inputs.SetProperty("ProcessName", "VHA SSJ PostCode Check Process");

                                    if (isNumeric) {
                                        Inputs.SetProperty("PostCode", inputVal);
                                        Inputs.SetProperty("SubUrb", "");
                                    } else {
                                        Inputs.SetProperty("PostCode", "");
                                        Inputs.SetProperty("SubUrb", inputVal);
                                    }

                                    var Output = ser.InvokeMethod("RunProcess", Inputs);
                                    let data = Output.GetChildByType("ResultSet").childArray[0].childArray[0].childArray;
                                    let suggestions = [];

                                    data.forEach(function(item) {
                                        let props = item.propArray;
                                        let suburb = props["Suburb"] || "";
                                        let postcode = props["Postcode"] || "";
                                        let state = props["State"] || "";
                                        let longitude = props["Longitude"] || ""; //Marvin: Added for CM-6229
                                        let latitude = props["Latitude"] || ""; //Marvin: Added for CM-6229

                                        let label = `${suburb}, ${postcode}, ${state}`;
                                        suggestions.push({
                                            label: label,
                                            value: label,
                                            latitude: latitude,
                                            longitude: longitude,
                                            type: "Checkstorestock",
                                        });
                                    });

                                    response(suggestions);
                                } catch (e) {

                                    //alert unbale to search
                                }
                            },
                            select: function(event, ui) {
                                console.log("Selected:", ui.item);
                                checkstocktable(ui.item.latitude, ui.item.longitude);
                            },
                        });
                    });
                }

                VHASSJPropositionViewPR.prototype.BindData = function(bRefresh) {
                    SiebelAppFacade.VHASSJPropositionViewPR.superclass.BindData.apply(this, arguments);
                }

                VHASSJPropositionViewPR.prototype.BindEvents = function() {
                    SiebelAppFacade.VHASSJPropositionViewPR.superclass.BindEvents.apply(this, arguments);
                }

                VHASSJPropositionViewPR.prototype.EndLife = function() {
                    SiebelAppFacade.VHASSJPropositionViewPR.superclass.EndLife.apply(this, arguments);
                }

                return VHASSJPropositionViewPR;
            }());
            return "SiebelAppFacade.VHASSJPropositionViewPR";
        })
}