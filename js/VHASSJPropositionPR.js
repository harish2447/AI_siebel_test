if (typeof(SiebelAppFacade.VHASSJPropositionPR) === "undefined") {
  SiebelJS.Namespace("SiebelAppFacade.VHASSJPropositionPR");
  define("siebel/custom/VHASSJPropositionPR", ["siebel/jqgridrenderer"], function () {

    SiebelAppFacade.VHASSJPropositionPR = (function () {

      function VHASSJPropositionPR(pm) {
        SiebelAppFacade.VHASSJPropositionPR.superclass.constructor.apply(this, arguments);
      }

      SiebelJS.Extend(VHASSJPropositionPR, SiebelAppFacade.JQGridRenderer);

      VHASSJPropositionPR.prototype.ShowUI = function () {
        SiebelAppFacade.VHASSJPropositionPR.superclass.ShowUI.call(this);
        const placeHolderId = "s_" + this.GetPM().Get("GetFullId") + "_div";
        $("#" + placeHolderId).addClass("list-to-form-host");
      };

      VHASSJPropositionPR.prototype.BindEvents = function () {
        SiebelAppFacade.VHASSJPropositionPR.superclass.BindEvents.call(this);
      };

      VHASSJPropositionPR.prototype.BindData = function (refresh) {
        SiebelAppFacade.VHASSJPropositionPR.superclass.BindData.call(this, refresh);

        const pm = this.GetPM();
        const placeHolderId = "s_" + pm.Get("GetFullId") + "_div";
        const $grid = $("#" + placeHolderId + " .ui-jqgrid-btable");

        if ($grid.length === 0) return;

        let $formContainer = $("#" + placeHolderId + " .form-sections-container");
        if ($formContainer.length === 0) {
          $formContainer = $("<div class='form-sections-container'/>").insertBefore($grid);
        } else {
          $formContainer.empty();
        }

        // Iterate visible rows and convert each into a form section
        $grid.find("tr.jqgrow").each(function () {
          const $row = $(this);
          const $section = $("<section class='record-section'/>");

          // Example grouping: adjust selectors based on your columns
          const $header = $("<div class='section-header'/>");
          const $details = $("<div class='section-details'/>");

          // Move existing cells (not clone) to preserve Siebel behavior
          
// Clone entire TD content (including text and tags)
          $header.append($row.find("td[aria-roledescription$='SR #']").clone());
          $header.append($row.find("td[aria-roledescription$='Simple View']").clone());

          $details.append($row.find("td[aria-roledescription='Type']").clone());
          $details.append($row.find("td[aria-describedby$='Priority']").clone());
          $details.append($row.find("td[aria-roledescription='Status']").clone());
          $details.append($row.find("td[aria-roledescription='Sub-Status']").clone());

          $section.append($header, $details);
          $formContainer.append($section);
        });

        // Hide the original grid but keep it in DOM for Siebel logic
        $grid.addClass("grid-hidden");
      };

      return VHASSJPropositionPR;
    }());
    return "SiebelAppFacade.VHASSJPropositionPR";
  });
}
