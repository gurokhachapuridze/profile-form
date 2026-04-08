import axios from "axios";
interface CountryApiResponse  {
    name: {
        common: string;
    },
    cca2: string;
}


export interface Country  {
    label: string;
    code: string;
}

export const fetchCountries = async (): Promise<Country[]> => {
    const {data} = await axios.get<CountryApiResponse[]>("https://restcountries.com/v3.1/all?fields=name,cca2");
    return data.map(country => ({
        label: country.name.common,
        code: country.cca2
    })).sort((a, b) => a.label.localeCompare(b.label));
};
