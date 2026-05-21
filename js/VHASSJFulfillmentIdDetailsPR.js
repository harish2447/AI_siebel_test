if (typeof (SiebelAppFacade.VHASSJFulfillmentIdDetailsPR) === "undefined") {

	SiebelJS.Namespace("SiebelAppFacade.VHASSJFulfillmentIdDetailsPR");
	define("siebel/custom/VHASSJFulfillmentIdDetailsPR", ["siebel/viewpr"],
		function () {
			SiebelAppFacade.VHASSJFulfillmentIdDetailsPR = (function () {


				function VHASSJFulfillmentIdDetailsPR(pm) {
					SiebelAppFacade.VHASSJFulfillmentIdDetailsPR.superclass.constructor.apply(this, arguments);
				}

				SiebelJS.Extend(VHASSJFulfillmentIdDetailsPR, SiebelAppFacade.ViewPR);

				VHASSJFulfillmentIdDetailsPR.prototype.Init = function () {
					SiebelAppFacade.VHASSJFulfillmentIdDetailsPR.superclass.Init.apply(this, arguments);
					//SiebelJS.Log(this.GetPM().Get("GetName")+": VHASSJFulfillmentIdDetailsPR:      Init method reached.");
				}

				VHASSJFulfillmentIdDetailsPR.prototype.ShowUI = function () {
					//SiebelJS.Log(this.GetPM().Get("GetName")+": VHASSJFulfillmentIdDetailsPR:      ShowUI method reached.");
					SiebelAppFacade.VHASSJFulfillmentIdDetailsPR.superclass.ShowUI.apply(this, arguments);
				}

				VHASSJFulfillmentIdDetailsPR.prototype.BindData = function (bRefresh) {
					//SiebelJS.Log(this.GetPM().Get("GetName")+": VHASSJFulfillmentIdDetailsPR:      BindData method reached.");
					SiebelAppFacade.VHASSJFulfillmentIdDetailsPR.superclass.BindData.apply(this, arguments);

					$("#idType").on("change", function () {
						const selected = $(this).val();
						if (selected == "passport") {
							$("#passportLayout").show();
							$("#countryOfIssue").show();
							$("#passportSummary").hide();
						} else {
							$("#passportLayout", "#countryOfIssue", "#passportSummary").hide();
						}
					});

					$("#validateSaveBtn").on('click', function () {
						const idType = $("#idType").val();
						const passportNumber = $("#passportNumber").val().trim();
						const firstName = $("#firstName").val().trim();
						const lastName = $("#lastName").val().trim();
						const dob = $("#dob").val();
						const expiryDate = $("#expiryDate").val();
						const country = $("#country").val();

						if (!idType || !passportNumber || !firstName || !lastName || !dob || !expiryDate || !country) {
							alert("please fill all fields before saving");
							return;
						}

						$("#summaryIdType").text(idType);
						$("#summaryCountry").text(country);
						$("#summaryExpiry").text(expiryDate);

						$("#passportLayout").hide();
						$("#countryOfIssue").hide();
						$("#passportSummary").show();
						$('#selectIdType').hide();

						$("#editPassportBtn").on('click', function () {
							$("#passportSummary").hide();
							$("#passportLayout").show();
							$("#countryOfIssue").show();
						});

					});
				}

				VHASSJFulfillmentIdDetailsPR.prototype.BindEvents = function () {
					//SiebelJS.Log(this.GetPM().Get("GetName")+": VHASSJFulfillmentIdDetailsPR:      BindEvents method reached.");
					SiebelAppFacade.VHASSJFulfillmentIdDetailsPR.superclass.BindEvents.apply(this, arguments);
				}

				VHASSJFulfillmentIdDetailsPR.prototype.EndLife = function () {
					//SiebelJS.Log(this.GetPM().Get("GetName")+": VHASSJFulfillmentIdDetailsPR:      EndLife method reached.");
					SiebelAppFacade.VHASSJFulfillmentIdDetailsPR.superclass.EndLife.apply(this, arguments);
				}

				return VHASSJFulfillmentIdDetailsPR;
			}()
			);
			return "SiebelAppFacade.VHASSJFulfillmentIdDetailsPR";
		})
}