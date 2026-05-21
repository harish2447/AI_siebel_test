if (typeof VHARecommendationsViewTemplate=== "undefined") {
    var VHARecommendationsViewTemplate= {};

    function createsrvcstodiscuss() {
        return '<div class="ts-applet-from ts-feature-config">\
			<div>\
				<span class="vha-bold-h1">Configure Additional Features</span>\
			</div>\
			<div>\
				<div class="parent-controls-container ts-roaming-method">\
					<span class="field-label field-label-override">Internationl Roaming Plan to be Active on</span>\
					<div class="applet-button applet-button-active" val="5Roaming">$5 Roaming</div>\
					<div class="applet-button applet-button-passive" val="PAYG">Pay as You Go</div>\
					<div class="applet-button applet-button-passive" val="Off">Off</div>\
				</div>\
				<div class="parent-controls-container ts-data-addon-method">\
					<span class="field-label field-label-override">Add Data Add-ons</span>\
					<div class="applet-button applet-button-active" val="NotInterested">Not Interested</div>\
					<div class="applet-button applet-button-passive" val="OneOff">One-Off</div>\
					<div class="applet-button applet-button-passive" val="Recurring">Recurring</div>\
					<div class="VFDisplayNone parent-controls-container ts-data-addon-container">\
					<input class="input-field input-margin-left" id="ts-feature-config-addon" placeholder="select"/>\
					<span class="siebui-icon-dropdown applet-form-combo applet-list-combo ts-addon-drop-down" parId="#ts-feature-config-addon" data-allowdblclick="true"></span>\
					</div>\
				</div>\
				<div class="parent-controls-container ts-international-call-method">\
					<span class="field-label field-label-override">Add International Calls Add-ons</span>\
					<div class="applet-button applet-button-active" val="NotInterested">Not Interested</div>\
					<div class="applet-button applet-button-passive" val="OneOff">One-Off</div>\
					<div class="applet-button applet-button-passive" val="Recurring">Recurring</div>\
					<div class="VFDisplayNone parent-controls-container ts-idd-addon-container">\
					<input class="input-field input-margin-left" id="ts-feature-config-idd" placeholder="select"/>\
					<span class="siebui-icon-dropdown applet-form-combo applet-list-combo ts-idd-drop-down" parId="#ts-feature-config-idd" data-allowdblclick="true"></span>\
					</div>\
				</div>\
				<div class="parent-controls-container">\
					<div class="VFDisplayNone parent-controls-container ts-data-addonterm-container">\
					<input class="input-field input-margin-left" id="ts-feature-config-termidd" placeholder="select term"/>\
					<span class="siebui-icon-dropdown applet-form-combo applet-list-combo ts-termidd-drop-down" parId="#ts-feature-config-termidd" data-allowdblclick="true"></span>\
					</div>\
				</div>\
				<div class="parent-controls-container ts-discounts-method">\
					<span class="field-label field-label-override">Add Restricted Discounts</span>\
					<div class="applet-button applet-button-active" val="NotInterested">Not Interested</div>\
					<div class="applet-button applet-button-passive" val="Recurring">Recurring</div>\
				</div>\
				<div class="parent-controls-container">\
						<div class="applet-subsection ts-product-selection VFDisplayNone">\
							<div class="parent-controls-container">\
								<span class="item-label-title vcol-1">Products</span>\
								<span class="item-label-title vcol-2">Amount</span>\
								<span class="item-label-title vcol-3">Period</span>\
								<span class="item-label-title vcol-4">Reason Code</span>\
							</div>\
						</div>\
					</div>\
				<div class="parent-controls-container ts-pickinsurance-method">\
					<span class="field-label field-label-override">Pick Device Care</span>\
					<select class="input-field insurance-type" id="ts-new-device-ins">\
					<option>Insurance 1</option>\
					<option>Insurance 2</option>\
					<option>Insurance 3</option>\
					</select>\
				</div>\
				<div class="parent-controls-container ts-addremoveins-method">\
					<span class="field-label field-label-override">Add/Remove Device Care for existing device?</span>\
					<div class="applet-button applet-button-passive" val="Yes">Yes</div>\
					<div class="applet-button applet-button-active" val="No">No</div>\
				</div>\
				<div class="vha-ins-dtls p-4 ml-3 mb-4 VFDisplayNone">\
					<div class="row vha-bold-h1">\
						<div class="col-md-3">Device Name</div>\
						<div class="col-md-3">Existing Device Care</div>\
						<div class="col-md-3">Action</div>\
						<div></div>\
					</div>\
					<div class="vha-insurance-content"></div>\
				</div>\
			</div>\
		</div>';
    }
}