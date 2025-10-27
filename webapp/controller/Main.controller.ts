import Localization from "sap/base/i18n/Localization";
import Button from "sap/m/Button";
import CheckBox from "sap/m/CheckBox";
import DatePicker from "sap/m/DatePicker";
import Input from "sap/m/Input";
import Select from "sap/m/Select";
import StepInput from "sap/m/StepInput";
import Event from "sap/ui/base/Event";
import Locale from "sap/ui/core/Locale";
import LocaleData from "sap/ui/core/LocaleData";
import Controller from "sap/ui/core/mvc/Controller";
import View from "sap/ui/core/mvc/View";
import JSONModel from "sap/ui/model/json/JSONModel";

/**
 * @namespace mrg.strada.mrg.strada.controller
 */
export default class Main extends Controller {

    private bEnabled: boolean = false;
    /*eslint-disable @typescript-eslint/no-empty-function*/
    public onInit(): void {
        // Create local model on View to display countries by locale language
        const oCountriesRaw = this.getTerritories();
        const oCountries = {
            "countries": Object.entries(oCountriesRaw).map(([key, value]) => {
                return {
                    key: key,
                    name: value
                };
            })
        };
        const oCountryModel = new JSONModel(oCountries);
        oCountryModel.setSizeLimit(400);
        (this.getView() as View).setModel(oCountryModel, "LocaleCountry");

        // Create local model with boolean property to enable or disable with clicking the button
        const oBoolModel = new JSONModel({ isEnabled: this.bEnabled });
        this.getView()?.setModel(oBoolModel, "isEnabled");

    }
    //https://stackoverflow.com/questions/50916889/create-country-list-from-json/50934253#50934253
    private onEdit(oEvent: Event) {
        this.bEnabled = !this.bEnabled;
        (this.getView()?.getModel("isEnabled") as JSONModel).setProperty("/isEnabled", this.bEnabled );
        const oBtn = (this.byId("mainBtnEdit") as Button);
        if (this.bEnabled) {
            oBtn.setIcon("sap-icon://display");
            oBtn.setText("Display");
        } else {
            oBtn.setIcon("sap-icon://edit");
            oBtn.setText("Edit");
        }
    }

    private getTerritories() {
        const sCurrentLocaleId = (Localization.getLanguageTag() as unknown) as string;
        const oLocale = new Locale(sCurrentLocaleId);
        const oLocaleData = LocaleData.getInstance(oLocale);
        return oLocaleData.getTerritories();
    }
}