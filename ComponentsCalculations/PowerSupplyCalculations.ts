import { useState, useEffect } from 'react';
import { PowerSupply } from "@/types";
import { arrayZasilacze } from "@/utils/arrays";

export const usePowerSupplyCalculations = () => {
    const [DaneSprawnoscZasilacz, setDaneSprawnoscZasilacz] = useState(50);
    const [DaneMocZasilacz, setDaneMocZasilacz] = useState(50);
    const [DaneCenaZasilacz, setDaneCenaZasilacz] = useState(574);

    const [MaxSprawnoscZasilacz, setMaxSprawnoscZasilacz] = useState(0);
    const [MaxMocZasilacz, setMaxMocZasilacz] = useState(0);
    const [MINCenaZasilacz, setMINCenaZasilacz] = useState(0);
    const [MAXCenaZasilacz, setMAXCenaZasilacz] = useState(0);

    useEffect(() => {
        if (MINCenaZasilacz !== 0 && MAXCenaZasilacz !== 0) {
            const middleCenaZasilacz = (MINCenaZasilacz + MAXCenaZasilacz) / 2;
            setDaneCenaZasilacz(middleCenaZasilacz);
        }
    }, [MINCenaZasilacz, MAXCenaZasilacz]);

    const [tablicaTOPZasilacz, setTablicaTOPZasilacz] = useState<PowerSupplyWithWynik[]>([]);

    interface PowerSupplyWithWynik extends PowerSupply {
        Wynik: number;
    }

    const sumaSuwakZasilacz = DaneSprawnoscZasilacz + DaneMocZasilacz;

    const arraySprawnoscZasilacz: number[] = [];
    const arrayMocZasilacz: number[] = [];

    const metodaSAWZasilacz = () => {
        arrayZasilacze.forEach(zasilacz => {
            arraySprawnoscZasilacz.push((zasilacz.Sprawnosc / MaxSprawnoscZasilacz) * (DaneSprawnoscZasilacz / sumaSuwakZasilacz));
            arrayMocZasilacz.push((zasilacz.Moc / MaxMocZasilacz) * (DaneMocZasilacz / sumaSuwakZasilacz));
        });

        const arrayWynikiZasilacz: PowerSupplyWithWynik[] = arrayZasilacze.map((zasilacz, i) => ({
            Wynik: arraySprawnoscZasilacz[i] + arrayMocZasilacz[i],
            ...zasilacz
        }));

        arrayWynikiZasilacz.sort((a, b) => b.Wynik - a.Wynik);

        setTablicaTOPZasilacz(arrayWynikiZasilacz);
    };

    return {
        DaneSprawnoscZasilacz,
        setDaneSprawnoscZasilacz,
        DaneMocZasilacz,
        setDaneMocZasilacz,
        DaneCenaZasilacz,
        setDaneCenaZasilacz,
        MaxSprawnoscZasilacz,
        setMaxSprawnoscZasilacz,
        MaxMocZasilacz,
        setMaxMocZasilacz,
        MINCenaZasilacz,
        setMINCenaZasilacz,
        MAXCenaZasilacz,
        setMAXCenaZasilacz,
        tablicaTOPZasilacz,
        metodaSAWZasilacz
    };
};