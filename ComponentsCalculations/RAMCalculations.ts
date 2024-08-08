import { useState, useEffect } from 'react';
import { RAM } from "@/types";
import { arrayPamieciRam } from "@/utils/arrays";

export const useRAMCalculations = () => {
    const [DaneIloscPamieciRam, setDaneIloscPamieciRam] = useState(50);
    const [DaneOpoznieniePamiecRam, setDaneOpoznieniePamiecRam] = useState(50);
    const [DaneTaktowaniePamiecRam, setDaneTaktowaniePamiecRam] = useState(50);
    const [DaneCenaPamiecRam, setDaneCenaPamiecRam] = useState(0);

    const [MAXIloscPamieciRam, setMAXIloscPamieciRam] = useState(0);
    const [MINOpoznieniePamiecRam, setMINOpoznieniePamiecRam] = useState(0);
    const [MAXTaktowaniePamiecRam, setMAXTaktowaniePamiecRam] = useState(0);
    const [MINCenaPamiecRam, setMINCenaPamiecRam] = useState(0);
    const [MAXCenaPamiecRam, setMAXCenaPamiecRam] = useState(0);

    useEffect(() => {
        if (MINCenaPamiecRam !== 0 && MAXCenaPamiecRam !== 0) {
            const middleCenaPamiecRam = (MINCenaPamiecRam + MAXCenaPamiecRam) / 2;
            setDaneCenaPamiecRam(middleCenaPamiecRam);
        }
    }, [MINCenaPamiecRam, MAXCenaPamiecRam]);

    const [tablicaTOPPamiecRam, setTablicaTOPPamiecRam] = useState<RAMWithWynik[]>([]);

    interface RAMWithWynik extends RAM {
        Wynik: number;
    }

    const sumaSuwakPamiecRam = [DaneIloscPamieciRam, DaneOpoznieniePamiecRam, DaneTaktowaniePamiecRam].reduce((a, b) => a + b, 0);

    const arrayIloscPamieciRam: number[] = [];
    const arrayOpoznieniePamiecRam: number[] = [];
    const arrayTaktowaniePamiecRam: number[] = [];

    const metodaSAWPamiecRAM = () => {
        arrayPamieciRam.forEach(pamiec => {
            arrayIloscPamieciRam.push((parseInt(pamiec.IloscPamieci.toString()) / MAXIloscPamieciRam) * (DaneIloscPamieciRam / sumaSuwakPamiecRam));
            arrayOpoznieniePamiecRam.push((MINOpoznieniePamiecRam / parseInt(pamiec.Opoznienie.toString())) * (DaneOpoznieniePamiecRam / sumaSuwakPamiecRam));
            arrayTaktowaniePamiecRam.push((parseInt(pamiec.Taktowanie.toString()) / MAXTaktowaniePamiecRam) * (DaneTaktowaniePamiecRam / sumaSuwakPamiecRam));
        });

        const arrayWynikiSAWPamiecRam: RAMWithWynik[] = arrayPamieciRam.map((pamiec, i) => ({
            Wynik: arrayIloscPamieciRam[i] + arrayOpoznieniePamiecRam[i] + arrayTaktowaniePamiecRam[i],
            ...pamiec
        }));

        arrayWynikiSAWPamiecRam.sort((a, b) => b.Wynik - a.Wynik);

        setTablicaTOPPamiecRam(arrayWynikiSAWPamiecRam);
    };

    return {
        DaneIloscPamieciRam,
        setDaneIloscPamieciRam,
        DaneOpoznieniePamiecRam,
        setDaneOpoznieniePamiecRam,
        DaneTaktowaniePamiecRam,
        setDaneTaktowaniePamiecRam,
        DaneCenaPamiecRam,
        setDaneCenaPamiecRam,
        MAXIloscPamieciRam,
        setMAXIloscPamieciRam,
        MINOpoznieniePamiecRam,
        setMINOpoznieniePamiecRam,
        MAXTaktowaniePamiecRam,
        setMAXTaktowaniePamiecRam,
        MINCenaPamiecRam,
        setMINCenaPamiecRam,
        MAXCenaPamiecRam,
        setMAXCenaPamiecRam,
        tablicaTOPPamiecRam,
        metodaSAWPamiecRAM
    };
};