if (typeof VHASSJStoreStockTemplate === "undefined") {
    var VHASSJStoreStockTemplate = {};
	function CheckstorestockUI() {
		$(".vha-scj-st3-tabs").html("");
		$(".vha-scj-st3-tabs").html(`<div class="vha-scj-check-str-popup-overlay">
		  <div class="vha-scj-check-str-popup-content">
		   <div class="vha-scj-pop-header">
			
			<div class="vha-scj-check-str-popup-title">Check store stock</div>
		   <span class="vha-scj-check-str-popup-close-icon">&times;</span>
		   </div>
			<hr>
                        <div class="vha-scj-check-str-popup-body">
			<div class="vha-scj-check-str-popup-device"></div>
		  <div class="d-flex align-items-center">
				<label class="vha-scj-check-str-popup-label">Search store options</label>
				<input type="text" class="vha-scj-check-str-popup-input ui-autocomplete-input" placeholder="Suburb or postcode" value="">
				<div class="vha-scj-check-str-popup-checkbox">
					<input type="checkbox" id="vha-scj-check-str-popup-coverage">
					<label for="vha-scj-check-str-popup-coverage">Same as coverage check</label>
				</div>
		 </div>
			<table class="vha-scj-check-str-popup-table">
			  <thead>
				<tr>
				  <th>Store name</th>
				  <th>Store code</th>
				  <th>Device availability</th>
				  <th>Store working Hours</th>
				  <th>Store address</th>
				</tr>
			  </thead>
			  <tbody></tbody>
			</table>

			<div class="vha-scj-check-str-popup-pagination">
			  <div class="vha-scj-check-str-popup-pagination-info"></div>
			  <div class="vha-scj-check-str-popup-pagination-controls">
				<button class="vha-scj-check-str-popup-prev">&lt;</button>
				<button class="vha-scj-check-str-popup-next">&gt;</button>
			  </div>
			</div>
                        </div>
			<hr>
			<div class="d-flex justify-content-end align-items-center vha-scj-check-str-popup-closebtn">
				<button class="vha-scj-check-str-popup-close-btn">Close</button>
			</div>
			
		  </div>
		</div>
		`);
	}
}