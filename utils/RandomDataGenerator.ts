export const handleRandom = (
    setDaneIloscRdzeniProcesor: React.Dispatch<React.SetStateAction<number>>,
    setDaneIntegraProcesor: React.Dispatch<React.SetStateAction<number>>,
    setDanePodkrecanieProcesor: React.Dispatch<React.SetStateAction<number>>,
    setDaneOszczednoscProcesor: React.Dispatch<React.SetStateAction<number>>,
    setDaneCenaProcesor: React.Dispatch<React.SetStateAction<number>>,
    MINCenaProcesor: number,
    MAXCenaProcesor: number,
    setDaneIloscRdzeniKartaGraficzna: React.Dispatch<React.SetStateAction<number>>,
    setDaneRayTracingKartaGraficzna: React.Dispatch<React.SetStateAction<number>>,
    setDanePamiecVRAMKartaGraficzna: React.Dispatch<React.SetStateAction<number>>,
    setDaneOszczednoscKartaGraficzna: React.Dispatch<React.SetStateAction<number>>,
    setDaneCenaKartaGraficzna: React.Dispatch<React.SetStateAction<number>>,
    MINCenaKartaGraficzna: number,
    MAXCenaKartaGraficzna: number,
    setDaneIloscGniazdRamPlytaGlowna: React.Dispatch<React.SetStateAction<number>>,
    setDaneIloscZlaczSataPlytaGlowna: React.Dispatch<React.SetStateAction<number>>,
    setDaneCenaPlytaGlowna: React.Dispatch<React.SetStateAction<number>>,
    MINCenaPlytaGlowna: number,
    MAXCenaPlytaGlowna: number,
    setDaneIloscPamieciRam: React.Dispatch<React.SetStateAction<number>>,
    setDaneOpoznieniePamiecRam: React.Dispatch<React.SetStateAction<number>>,
    setDaneTaktowaniePamiecRam: React.Dispatch<React.SetStateAction<number>>,
    setDaneCenaPamiecRam: React.Dispatch<React.SetStateAction<number>>,
    MINCenaPamiecRam: number,
    MAXCenaPamiecRam: number,
    setDaneSprawnoscZasilacz: React.Dispatch<React.SetStateAction<number>>,
    setDaneMocZasilacz: React.Dispatch<React.SetStateAction<number>>,
    setDaneCenaZasilacz: React.Dispatch<React.SetStateAction<number>>,
    MINCenaZasilacz: number,
    MAXCenaZasilacz: number,
    setDanePojemnoscDyskSSD: React.Dispatch<React.SetStateAction<number>>,
    setDaneWydajnoscDyskSSD: React.Dispatch<React.SetStateAction<number>>,
    setDaneCenaDyskSSD: React.Dispatch<React.SetStateAction<number>>,
    MINCenaDyskSSD: number,
    MAXCenaDyskSSD: number,
    setDanePojemnoscDyskHDD: React.Dispatch<React.SetStateAction<number>>,
    setDaneWydajnoscDyskHDD: React.Dispatch<React.SetStateAction<number>>,
    setDaneCenaDyskHDD: React.Dispatch<React.SetStateAction<number>>,
    MINCenaDyskHDD: number,
    MAXCenaDyskHDD: number,
    setDaneWentylatoryObudowa: React.Dispatch<React.SetStateAction<number>>,
    setDanePodswietlenieObudowa: React.Dispatch<React.SetStateAction<number>>,
    setDaneMAXWentylatoryObudowa: React.Dispatch<React.SetStateAction<number>>,
    setDaneSzkloObudowa: React.Dispatch<React.SetStateAction<number>>,
    setDaneWielkoscObudowa: React.Dispatch<React.SetStateAction<number>>,
    setDaneCenaObudowa: React.Dispatch<React.SetStateAction<number>>,
    MINCenaObudowa: number,
    MAXCenaObudowa: number
) => {
    setDaneIloscRdzeniProcesor(Math.floor(Math.random() * 101));
    setDaneIntegraProcesor(Math.floor(Math.random() * 101));
    setDanePodkrecanieProcesor(Math.floor(Math.random() * 101));
    setDaneOszczednoscProcesor(Math.floor(Math.random() * 101));
    setDaneCenaProcesor(MINCenaProcesor + Math.floor(Math.random() * (MAXCenaProcesor - MINCenaProcesor + 1)));

    setDaneIloscRdzeniKartaGraficzna(Math.floor(Math.random() * 101));
    setDaneRayTracingKartaGraficzna(Math.floor(Math.random() * 101));
    setDanePamiecVRAMKartaGraficzna(Math.floor(Math.random() * 101));
    setDaneOszczednoscKartaGraficzna(Math.floor(Math.random() * 101));
    setDaneCenaKartaGraficzna(MINCenaKartaGraficzna + Math.floor(Math.random() * (MAXCenaKartaGraficzna - MINCenaKartaGraficzna + 1)));

    setDaneIloscGniazdRamPlytaGlowna(Math.floor(Math.random() * 101));
    setDaneIloscZlaczSataPlytaGlowna(Math.floor(Math.random() * 101));
    setDaneCenaPlytaGlowna(MINCenaPlytaGlowna + Math.floor(Math.random() * (MAXCenaPlytaGlowna - MINCenaPlytaGlowna + 1)));

    setDaneIloscPamieciRam(Math.floor(Math.random() * 101));
    setDaneOpoznieniePamiecRam(Math.floor(Math.random() * 101));
    setDaneTaktowaniePamiecRam(Math.floor(Math.random() * 101));
    setDaneCenaPamiecRam(MINCenaPamiecRam + Math.floor(Math.random() * (MAXCenaPamiecRam - MINCenaPamiecRam + 1)));

    setDaneSprawnoscZasilacz(Math.floor(Math.random() * 101));
    setDaneMocZasilacz(Math.floor(Math.random() * 101));
    setDaneCenaZasilacz(MINCenaZasilacz + Math.floor(Math.random() * (MAXCenaZasilacz - MINCenaZasilacz + 1)));

    setDanePojemnoscDyskSSD(Math.floor(Math.random() * 101));
    setDaneWydajnoscDyskSSD(Math.floor(Math.random() * 101));
    setDaneCenaDyskSSD(MINCenaDyskSSD + Math.floor(Math.random() * (MAXCenaDyskSSD - MINCenaDyskSSD + 1)));

    setDanePojemnoscDyskHDD(Math.floor(Math.random() * 101));
    setDaneWydajnoscDyskHDD(Math.floor(Math.random() * 101));
    setDaneCenaDyskHDD(MINCenaDyskHDD + Math.floor(Math.random() * (MAXCenaDyskHDD - MINCenaDyskHDD + 1)));

    setDaneWentylatoryObudowa(Math.floor(Math.random() * 101));
    setDanePodswietlenieObudowa(Math.floor(Math.random() * 101));
    setDaneMAXWentylatoryObudowa(Math.floor(Math.random() * 101));
    setDaneSzkloObudowa(Math.floor(Math.random() * 101));
    setDaneWielkoscObudowa(Math.floor(Math.random() * 101));
    setDaneCenaObudowa(MINCenaObudowa + Math.floor(Math.random() * (MAXCenaObudowa - MINCenaObudowa + 1)));
};