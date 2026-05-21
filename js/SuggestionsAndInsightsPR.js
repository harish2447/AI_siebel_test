
if (typeof (SiebelAppFacade.SuggestionsAndInsightsPR) === "undefined") {

    SiebelJS.Namespace("SiebelAppFacade.SuggestionsAndInsightsPR");
    define("siebel/custom/SuggestionsAndInsightsPR", ["siebel/jqgridrenderer"],
        function () {
            SiebelAppFacade.SuggestionsAndInsightsPR = (function () {

                function SuggestionsAndInsightsPR(pm) {
                    SiebelAppFacade.SuggestionsAndInsightsPR.superclass.constructor.apply(this, arguments);
                }

                SiebelJS.Extend(SuggestionsAndInsightsPR, SiebelAppFacade.JQGridRenderer);

                SuggestionsAndInsightsPR.prototype.Init = function () {

                    SiebelAppFacade.SuggestionsAndInsightsPR.superclass.Init.apply(this, arguments);

                }

                SuggestionsAndInsightsPR.prototype.ShowUI = function () {

                    SiebelAppFacade.SuggestionsAndInsightsPR.superclass.ShowUI.apply(this, arguments);
					SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("VHA Pega Order More Details").SetFieldValue("Notification", "true"); //added for 4582
                    SiebelApp.S_App.GetActiveBusObj().GetBusCompByName("VHA Pega Order More Details").WriteRecord();

                }

                SuggestionsAndInsightsPR.prototype.BindData = function (bRefresh) {

                    SiebelAppFacade.SuggestionsAndInsightsPR.superclass.BindData.apply(this, arguments);
                    var appletPM = this.GetPM();
                    var appletId = appletPM.Get('GetFullId');
                    var lGrid = this.GetGrid();
                    var sRecordSet = appletPM.Get('GetRecordSet');
                    var sDisplayValues = ['Relevant', 'Not relevant'] //to be converted to LOV later
                    for (var i = 0; i < sRecordSet.length; i++) {
                        var sSelectedVal =sRecordSet[i]['Outcome']
                        var lRowNum = i + 1;
                        var sRow = $('#s_' + appletId + '_div tr[role="row"][id="' + lRowNum + '"] td:last-child');
                        var sRadioHTML = '<div class="btnGrp dummyFeedback" btnRow = "' + i + '">'
                        for (j = 0; j < sDisplayValues.length; j++) {
                            sRadioHTML += '<input type="radio" '+(sSelectedVal == sDisplayValues[j]? 'checked="checked"':'')+' id="'+i+'_' + sDisplayValues[j] + '_' + j + '" name="recommendations_outcome_'+i+'" value="' + sDisplayValues[j] + '"><label for="' + sDisplayValues[j] + '_'+i+'">' + sDisplayValues[j] + '</label>'
                        }
                        sRadioHTML += '</div>'
                      //  $(sRow).append(sRadioHTML)
                          $(sRadioHTML).insertAfter(sRow);
                          $('#'+appletId).addClass('recommendations');
                          $('.btnGrp input').change(function(e){
                            var lCurrActiveRow = appletPM.Get('GetRowsSelectedArray').indexOf(true);
                            var lClickedOnRow = $(this).parents('.btnGrp').attr('btnrow');
                            if(lCurrActiveRow != lClickedOnRow){
// set the active recordset
                            }

                            appletPM.Get('GetBusComp').SetFieldValue('Outcome', $(this).val());
                          });
                }
                var sRowCount = appletPM.Get('GetRowCounter');
				if(sRowCount){
					var sRowCounter = '<td class="sRowCounter">'+sRowCount+' items</td>'
				var recordset = $(sRowCounter).insertBefore($('#'+appletId).find('.ui-pg-table>tbody>tr>td[id*=center] tr>td:first-child'));
				}
				if(sRecordSet.length == 0){
				 $('#'+appletId+' .ui-jqgrid').hide();
				 $('<div class="sNoRecordText">No suggestions and insights available</div>').insertBefore('#'+appletId+' .ui-jqgrid');
				}
            }

                SuggestionsAndInsightsPR.prototype.BindEvents = function () {

                    SiebelAppFacade.SuggestionsAndInsightsPR.superclass.BindEvents.apply(this, arguments);

                }

                SuggestionsAndInsightsPR.prototype.EndLife = function () {

                    SiebelAppFacade.SuggestionsAndInsightsPR.superclass.EndLife.apply(this, arguments);

                }

                return SuggestionsAndInsightsPR;
            }()
            );
            return "SiebelAppFacade.SuggestionsAndInsightsPR";
        })
}
