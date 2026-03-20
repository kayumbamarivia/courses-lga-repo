// Node.js Backend (app.js)
const express = require('express');
const app = express();
app.use(express.json());
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    next();
});

require('dotenv').config()


const questionBanks = {
    traffic: [
        {
            question:
                "Ikinyabiziga cyose cyangwa ibinyabiziga bigenda bigomba kugira:",
            options: [
                "a)Umuyobozi",
                "b)Umuherekeza",
                "c)A na B ni ibisubizo by'ukuri",
                "d)Nta gisubizo cy'ukuri kirimo",
            ],
            correct: 0,
            explanation: "Nta kinyabiziga kitagira shoferi(umuyobozi)",
        },
        {
            question:
                "Ijambo 'akayira' bivuga inzira nyabagendwa ifunganye yagenewe",
            options: [
                "a)Abanyamaguru",
                "b)Ibinyabiziga bigendera kubiziga bibiri",
                "c)A na B ni ibisubizo by'ukuri",
                "d)Nta gisubizo cy'ukuri kirimo",
            ],
            correct: 2,
            explanation:
                "Akayira kaba ari gato kuburyo kagenderwamo abanyamaguru n'ibinyamitende ibiri gusa",
        },
        {
            question:
                "Umurongo uciyemo uduce umenyesha ahegereye umurongo ushobora kuzuzwa n'uturanga gukata tw'ibara ryera utwo turanga cyerekezo tumenyesha:",
            options: [
                "a)Igisate cy'umuhanda abayobozi bagomba gukurikira",
                "b)Ahegereye umurongo ukomeje",
                "c)Igabanurwa ry'umubare w'ibisate by'umuhanda mu cyerekezo bajyamo",
                "d)A na C nibyo",
            ],
            correct: 2,
            explanation: "Umurongo ushobora kuzuzwa n'uturanga gukata",
        },
        {
            question:
                "Ahantu ho kugendera mu muhanda herekanwa n'ibimenyetso bimurika ibinyabiziga ntibishobora kuhagendera:",
            options: [
                "a)Biteganye",
                "b)Ku murongo umwe",
                "c)A na B nibyo",
                "d)Nta gisubizo cy'ukuri kirimo",
            ],
            correct: 3,
            explanation: "Byaterwa",
        },
        {
            question:
                "Ibinyabiziga bikurikira bigomba gukorerwa isuzumwa buri mwaka",
            options: [
                "a)Ibinyabiziga bigenewe gutwara abagenzi muri rusange",
                "b)Ibinyabiziga bigenewe gutwara ibintu birengeje toni 3.5",
                "c)Ibinyabiziga bigenewe kwigisha gutwara",
                "d)Ntagisubizo cy'ukuri kirimo",
            ],
            correct: 3,
            explanation:
                "Ibi ahubwo bikorerwa isuzumwa kabiri mu mwaka nyuma ya buri mezi 6",
        },
        {
            question:
                "Ubugari bwa romoruki ikuruwe n'ikinyamitende itatu ntibugomba kurenza ibipimo bikurikira:",
            options: [
                "a)Cm 75",
                "b)Cm 125",
                "c)Cm 265",
                "d)Nta gisubizo kirimo",
            ],
            correct: 3,
            explanation: "Nta bipimo bihari",
        },
        {
            question:
                "Uburebure bw'ibinyabiziga bikurikira ntibugomba kurenga metero 11:",
            options: [
                "a)Ibifite umutambiko umwe uhuza imipira",
                "b)Ibifite imitambiko ibiri ikurikiranye mu bugari bwayo",
                "c)Makuzungu",
                "d)Nta gisubizo kirimo",
            ],
            correct: 3,
            explanation: "",
        },
        {
            question:
                "Ikinyabiziga kibujijwe guhagarara akanya kanini aha hakurira:",
            options: [
                "a)Ahatarengeje metero 1 imbere cg inyuma y'ikinyabiziga gihagaze akanya gato cg kanini",
                "b)Ahantu hari ibimenyetso bibuza byabugenewe",
                "c)Aho abanyamaguru banyura mu muhanda ngo bakikire inkomyi",
                "d)Ibisubizo byose nibyo",
            ],
            correct: 3,
            explanation: "Hose harumvikana",
        },
        {
            question: "Kunyuranaho bikorerwa:",
            options: [
                "a)Mu ruhande rw'iburyo gusa",
                "b)Igihe cyose ni ibumoso",
                "c)Iburyo iyo unyura ku nyamaswa",
                "d)Nta gisubizo kirimo",
            ],
            correct: 3,
            explanation:
                "Ni ibumoso muri rusange riko iriya 'gusa' sibyo kuko ushobora kuba uhinduye ikerekezo",
        },
        {
            question:
                "Icyapa cyerekana umuvuduko ntarengwa ikinyabiziga kitagomba kurenza gishyirwa gusa ku binyabiziga bifite uburemere ntarengwa bukurikira:",
            options: [
                "a)Burenga toni 1",
                "b)Burenga toni 2",
                "c)Burenga toni 24",
                "d)Nta gisubizo cy'ukuri kirimo",
            ],
            correct: 3,
            explanation: "Ntago bigomba uburemere",
        },
        {
            question:
                "Ahatari mu insisiro umuvuduko ntarengwa mu ishaha wa velomoteri ni:",
            options: ["a)Km 50", "b)Km 40", "c)Km 30", "d)Nta gisubizo kirimo"],
            correct: 0,
            explanation: "Velomoteri 50",
        },
        {
            question:
                "Umuyobozi ugenda mu muhanda igihe ubugari bwawo budatuma anyuranaho nta nkomyi ashobora kunyura mukayira k'abanyamaguru ariko amaze kureba ibi bikurikira:",
            options: [
                "a)Umuvuduko w'abanyamaguru",
                "b)Ubugari bw'umuhanda",
                "c)Umubare w'abanyamaguru",
                "d)Ntagisubizo kirimo",
            ],
            correct: 3,
            explanation: "Ntago ibindi bisubizo byavamo",
        },
        {
            question:
                "Kubyerekeye kwerekana ibinyabiziga n'ukumurika kwabyo ndetse no kwerekana ihindura ry'ibyerekezo byabyo. Birabujijwe gukora andi matara cg utugarurarumuri uretse ibitegetswe ariko ntibireba amatara akurikira:",
            options: [
                "a)Amatara ndanga",
                "b)Amatara ari imbere mu modoka",
                "c)Amatara ndangaburambarare",
                "d)Ibisubizo byose nibyo",
            ],
            correct: 1,
            explanation: "Amatara y'imbere yemerewe guhindurwa",
        },
        {
            question:
                "Iyo nta matageko awugabanya umuvuduko ntarengwa w'amapikipiki mu isaha ni:",
            options: ["a)Km 25", "b)Km 70", "c)Km 40", "d)Nta gisubizo kirimo"],
            correct: 3,
            explanation:
                "Umuvuduko w'amapikipiki ushobora no kugera kuri Km 120...",
        },
        {
            question:
                "Uburyo bukoreshwa kugirango ikinyabiziga kigende igihe feri idakora neza bwitwa:",
            options: [
                "a)Feri y'urugendo",
                "b)Feri yo guhagarara umwanya munini",
                "c)Feri yo gutabara",
                "d)Nta gisubizo kirimo",
            ],
            correct: 2,
            explanation: "Ikinyabiziga gifite ikibazo cya feri",
        },
        {
            question:
                "Nibura ikinyabiziga gitegetswe kugira uduhanagurakirahure tungahe:",
            options: ["a)2", "b)3", "c)1", "d)Ntagisubizo kirimo"],
            correct: 2,
            explanation: "Nibura 1",
        },
        {
            question:
                "Amatara maremare y'ikinyibiziga agomba kuzimwa mu bihe bikurikira:",
            options: [
                "a)Iyo umuhanda umurikiye umuyobozi abasha kureba muri metero 20",
                "b)Iyo ikinyabiziga kigiye kubisikana n'ibindi",
                "c)Iyo ari munsisiro",
                "d)Ibisubizo byose nibyo",
            ],
            correct: 1,
            explanation:
                "Kudepasa amatara maremare aba azimijwe kugirango aduhuma abandi bayobozi",
        },
        {
            question:
                "Ikinyabiziga ntigishobora kugira amatara arenga abiri y'ubwoko bumwe keretse kubyerekeye amatara akurikira:",
            options: [
                "a)Itara ndangamubyimba",
                "b)Itara ryerekana icyerekezo",
                "c)Itara ndangaburumabarare",
                "d)Ibisubizo byose ni ukuri",
            ],
            correct: 3,
            explanation: "Ayamatara shobora kuba menshi",
        },
        {
            question:
                "Ubugari bwa romoruki ikuruwe n'igare cg velomoteri ntiburenza ibipimo bikurikira:",
            options: [
                "a)Cm 25",
                "b)Cm 125",
                "c)Cm 45",
                "d)Nta gisubizo kirimo",
            ],
            correct: 3,
            explanation: "",
        },
        {
            question:
                "Ibinyabiziga bikoreshwa nka tagisi, bitegerereza abantu mu nzira nyabagendwa, bishobora gushyirwaho itara ryerekana ko ikinyabiziga kitakodeshejwe. Iryo tara rishyirwaho ku buryo bukurikira:",
            options: [
                "a)Ni itara ry'icyatsi rishyirwa imbere kukinyabiziga",
                "b)Ni itara ry'icyatsi rishyirwa ibumoso",
                "c)Ni itara ry'umuhondo rishyirwa inyuma",
                "d)A na C ni ibisubizo by'ukuri",
            ],
            correct: 0,
            explanation: "Kitakodeshejwe icyatsi imbere",
        },
        {
            question:
                "Za otobisi zagenewe gutwara abanyeshuri zishobora gushyirwaho amatara abiri asa n'icunga rihishije amyasa kugirango yerekane ko zihagaze no kwerekana ko bagomba kwitonda, ayo matara ashyirwaho ku buryo bukurikira:",
            options: [
                "a)Amatara abiri ashyirwa inyuma",
                "b)Amatara abiri ashyirwa imbere",
                "c)Rimwe rishyirwa imbere irindi inyuma",
                "d)B na C nibyo",
            ],
            correct: 2,
            explanation: "Inyuma n'imbere kugirango hose babibone",
        },
        {
            question:
                "Itara ryo guhagarara ry'ibara ritukura rigomba kugaragara igihe ijuru rikeye nibura mu ntera ikurikira:",
            options: [
                "a)Metero 100 ku manywa na Metero 20 mu ijoro",
                "b)Metero 150 ku manywa na Metero 50 mu ijoro",
                "c)Metero 200 ku manywa na Metero 100 mu ijoro",
                "d)Nta gisubizo kirimo",
            ],
            correct: 3,
            explanation: "",
        },
        {
            question:
                "Iyo umuvuduko w'ibinyabiziga bidapakiye ushobora kurenga km 50 mu isaha ahategamye, bigomba kuba bifite ibikoresho by'ihoni byumvikanira mu ntera:",
            options: [
                "a)Metero 100",
                "b)Metero 200",
                "c)Metero 50",
                "d)Metero 150",
            ],
            correct: 2,
            explanation: "Umvuduko ihoni bidapakiye 50 50",
        },
        {
            question:
                "Birabujijwe kugenza ibinyabiziga bigendeshwa na moteri naza romoruki zikururwa nabyo, iyo ibiziga byambaye inziga zidahagwa cyangwa inziga zikururuka zifite umubyimba uri hasi ya cm4. Ariko ibyo ntibikurikizwa kubinyabiziga bikurikira:",
            options: [
                "a)Ku binyabiziga by'ingabo bijya ahatarenga Km 25",
                "b)Ibinyabiziga bihinga",
                "c)Ibinyabiziga bya police",
                "d)Nta gisubizo kirimo",
            ],
            correct: 3,
            explanation: "Cm 4",
        },
        {
            question:
                "Igice cyinzira nyabagendwa kigarukira ku mirongo ibiri yera icagaguye ibangikanye kandi gifite ubugari budahagije kugira ngo imodoka zitambuke neza, kiba ari:",
            options: [
                "a)Ahanyurwa n'amagare na velomoteri",
                "b)Ahanyurwa n'ingorofani",
                "c)Ahanyurwa n'ibinyamitende",
                "d)Nta gisubizo cy'ukuri kirimo",
            ],
            correct: 2,
            explanation: "Ibinyamitende",
        },
        {
            question:
                "Ubugari bwa romoruki ntiburenza ubugari bw'ikinyabiziga kiyikurura iyo ikuruwe n'ibinyabiziga bikurikira:",
            options: [
                "a)Igare",
                "b)Velomoteri",
                "c)Ipikipiki ifite akanyabiziga kometse ku ruhande rwayo",
                "d)Nta gisubizo kirimo",
            ],
            correct: 2,
            explanation: "Ipikipiki ifite akanyabiziga ku ruhande",
        },
        {
            question:
                "Iyo hatarimo indi myanya birabujijwe gutwara ku ntebe y'imbere y'imodoka abana badafite imyaka:",
            options: [
                "a)Imyaka 10",
                "b)Imyaka 12",
                "c)Imyaka 7",
                "d)Nta gisubizo kirimo",
            ],
            correct: 1,
            explanation: "Umwana 12",
        },
        {
            question:
                "Icyapa kivuga gutambuka mbere y'ibinyabiziga biturutse imbere gifite amabara akurikira:",
            options: [
                "a)Ubuso ni umweru",
                "b)Ikirango ni umutuku n'umukara",
                "c)Ikirango ni umweru n'umukara",
                "d)Nta gisubizo cy'ukuri kirimo",
            ],
            correct: 3,
            explanation: "",
        },
        {
            question:
                "Ni ryari itegeko rigenga gutambuka mbere kw'iburyo rikurikizwa mu masangano:",
            options: [
                "a)Iyo nta icyapa cyo gutambuka mbere gihari",
                "b)Iyo ikimenyetso kimurika cyagenewe ibinyabiziga kidakora",
                "c)A na B ni ibisubizo by'ukuri",
                "d)Nta gisubizo kirimo",
            ],
            correct: 2,
            explanation: "",
        },
        {
            question:
                "Ibimenyetso bimurika byerekana uburyo bwo kugendera mu muhanda kw'ibinyabiziga bishyirwa iburyo bw'umuhanda. Ariko bishobora no gushyirwa ibumoso cyangwa hejuru y'umuhanda:",
            options: [
                "a)Hakurikijwe icyerekezo abagenzi bireba baganamo",
                "b)Hakurikijwe icyo ibyo bimenyetso bigamije kwerekana",
                "c)Kugirango birusheho kugaragara neza",
                "d)Ibisubizo byose ni ukuri",
            ],
            correct: 2,
            explanation: "Kugaragara",
        },
        {
            question:
                "Iyo itara ry'umuhondo rimyatsa rikoreshejwe mu masangano y'amayira ahwanyije agaciro rishyirwa ahagana he:",
            options: [
                "a)Kuri buri nzira",
                "b)Hagati y'amasangano",
                "c)Iburyo bw'amasangano",
                "d)A na B ni ibisubizo by'ukuri",
            ],
            correct: 3,
            explanation: "",
        },
        {
            question:
                "Inkombe z'inzira nyabagendwa cyangwa z'umuhanda zishobora kugaragazwa n'ibikoresho ngarurarumuri. Ibyo bikoresho bigomba gushyirwaho ku buryo abagenzi babibona:",
            options: [
                "a)Babona gusa ibumoso bwabo iby'ibara ritukura",
                "b)Iburyo babona iby'ibara risa n'icunga rihishije gusa",
                "c)Babona iby'ibara ry'umuhondo ibumoso",
                "d)Nta gisubizo kirimo",
            ],
            correct: 3,
            explanation: "Akantu ka gusa siko",
        },
        {
            question:
                "Ibinyabiziga bikurikira bigomba gukorerwa isuzumwa rimwe mu mezi 6:",
            options: [
                "a)Ibinyabiziga bitwara abagenzi muri rusange",
                "b)Ibinyabiziga bigenewe gutwara ibintu birengeje toni 3.5",
                "c)Ibinyabiziga bigenewe kwigisha gutwara",
                "d)Ibisubizo byose ni ukuri",
            ],
            correct: 3,
            explanation: "",
        },
        {
            question:
                "Iyo kuyobya umuhanda ari ngombwa bigaragazwa kuva aho uhera no kuburebure bwawo n'icyapa gifite ubuso bw'amabara akurikira:",
            options: [
                "a)Ubururu",
                "b)Umweru",
                "c)Umutuku",
                "d)Nta gisubizo kirimo",
            ],
            correct: 0,
            explanation: "Kuyobya ubururu",
        },
        {
            question:
                "Ku mihanda ibyapa bikurikira bigomba kugaragazwa ku buryo bumwe:",
            options: [
                "a)Ibyapa biyobora n'ibitegeka",
                "b)Ibyapa biburira n'ibitegeka",
                "c)Ibyapa bibuza n'ibitegeka",
                "d)Nta gisubizo kirimo",
            ],
            correct: 2,
            explanation: "Kubuza no gutegeka",
        },
        {
            question:
                "Ni iyihe feri ituma imodoka igenda buhoro kandi igahagarara ku buryo bwizewe bubangutse kandi nyabwo, uko imodoka yaba yikoreye kose yaba igeze ahacuramye cyangwa ahaterera:",
            options: [
                "a)Feri y'urugendo",
                "b)Feri yo gutabara",
                "c)Feri yo guhagarara umwanya munini",
                "d)Nta gisubizo cy'ukuri kirimo",
            ],
            correct: 0,
            explanation: "",
        },
        {
            question:
                "Ibizirikisho by'iminyururu cyangwa by'insinga kimwe n'ibindi by'ingoboka bikoreshwa gusa igihe nta kundi umuntu yabigenza kandi nta kindi bigiriwe uretse gusa kugirango ikinyabiziga kigere aho kigomba gukorerwa kandi nturenze na rimwe km 20 mu isaha, ibyo bizirikisho bigaragazwa ku buryo bukurikira:",
            options: [
                "a)Agatambaro gatukura kuri Cm 50 z'umuhanda",
                "b)Ikimenyetso cy'itara risa n'icunga rihishije",
                "c)Icyapa cya mapnde enye zingana gifite Cm 20 kuri buri ruhande",
                "d)Nta gisubizo kirimo",
            ],
            correct: 3,
            explanation: "",
        },
        {
            question:
                "Uretse mu mujyi, ku yindi mihanda yajyenwe na minisitiri ushinzwe gutwara abantu n'ibintu, uburemere ntarengwa ku binyabizigabifite imitambiko itatu cyangwa irenga hatarimo makuzungu ni:",
            options: ["a)Toni 10", "b)Toni 12", "c)Toni 16", "d)Toni 24"],
            correct: 2,
            explanation: "Hatarimo makuzungu 16, irimo 12",
        },
        {
            question:
                "Ubugari bw'imizigo yikorewe n'ibinyamitende itatu n'ubwiyikorewe n'ibinyamitende 4 bifite cyangwa bidafite moteri kimwe n'ubw'iyikorewe na romuruki zikuruwe n'ibyo binyabiziga ntibushobora kurenga ibipimo bikurikira:",
            options: [
                "a)Cm 30 ku bugari bw'icyo kinyabiziga kidapakiye",
                "b)Ubugari ntarengwa budakuka ni metero 2 na sentimetero 50",
                "c)A na B ni ibisubizo by'ukuri",
                "d)Nta gisubizo kirimo",
            ],
            correct: 2,
            explanation: "",
        },
        {
            question:
                "Kunyura ku binyabiziga bindi, uretse icy'ibiziga bibiri, bibujijwe aha hakurikira:",
            options: [
                "a)Hafi y'iteme iyo hari umuhanda ufunganye",
                "b)Hafi y'aho abanyamaguru banyura",
                "c)Hafi y'ibice by'umuhanda bimeze nabi",
                "d)Ibi bisubizo byose ni ukuri",
            ],
            correct: 3,
            explanation: "",
        },
        {
            question:
                "Iyo nta mategeko uwugabanya by'umwihariko umuvuduko ntarengwa ku modoka zitwara abagenzi mu buryo bwa rusange ni:",
            options: [
                "a)Km 60 mu isaha",
                "b)Km 40 mu isaha",
                "c)Km 25 mu isaha",
                "d)Km 20 mu isaha",
            ],
            correct: 0,
            explanation: "Abagenzi km 60",
        },
        {
            question:
                "Iyo nta mategeko uwugabanya by'umwihariko umuvuduko ntarengwa ku modoka zikoreshwa nk'amavatiri y'ifasi cg amatagisi zifite uburemere bwemewe butarenga 3500 ni:",
            options: [
                "a)Km 60 mu isaha",
                "b)Km 40 mu isaha",
                "c)Km 75 mu isaha",
                "d)Km 20 mu isaha",
            ],
            correct: 2,
            explanation: "Amavatiti km 75",
        },
        {
            question:
                "Ikinyabiziga kibujijwe guhagarara akanya kanini aha hakurikira:",
            options: [
                "a)Imbere y'ahantu hinjirwa hakanasokerwa abantu benshi",
                "b)Mu muhanda aho ugabanyijemo ibisate bigaragazwa n'imirongo idacagaguye",
                "c)A na B ni ibisubizo by'ukuri",
                "d)Nta gisubizo kirimo",
            ],
            correct: 2,
            explanation: "Birumvikana",
        },
        {
            question:
                "Iyo bwije kugeza bukeye cyangwa bitewe n'uko ibihe bimeze nk'igihe cy'ibihu cg cy'imvura nyinshi bitagishoboka kubona neza muri m 200, udutsiko twose tw'abanyamaguru nk'imperekerane cg udutsiko tw'abanyeshuri bari ku murongo bayobowe n'umwarimu, iyo bagenda mu muhanda ku isonga hakaba hari abantu barenze umwe bagomba kugaragazwa kuburyo bukurikira:",
            options: [
                "a)Imbere ni itara ry'umuhondo ritwariwe ibumoso",
                "b)Inyuma ni itara ryera ritwariwe ibumoso n'umuntu uri ku murongo w'inyuma hafi y'umurongo ugabanya umuhanda mo kabiri",
                "c)A na B nibyo",
                "d)Ntagisubizo kirimo",
            ],
            correct: 3,
            explanation: "",
        },
        {
            question:
                "Utuyira turi ku mpande z'umuhanda n'inyengero zigiye hejuru biharirwa abanyamaguru mu bihe bikurira:",
            options: [
                "a)Iyo hari amategeko yihariye yerekanwa n'ibimenyetso",
                "b)Iyo badatatanye kandi bayobowe n'umwarimu",
                "c)Iyo hatari amategeko yihariye yerekanwa n'ibimenyetso",
                "d)Ibisubizo byose ni ukuri",
            ],
            correct: 2,
            explanation: "Iyo ntayandi mategeko ahari",
        },
        {
            question:
                "Imburira zimurika zemerewe gukoreshwa kugirango bemenyeshe umuyobozi ko bagiye kumunyuraho aha hakurikira:",
            options: [
                "a)Mu nsisiro gusa",
                "b)Ahegereye inyamatswa zikurura",
                "c)Hafi y'amatungo",
                "d)Nta gisubizo cy'ukuri kirimo",
            ],
            correct: 3,
            explanation: "Nahandi wazikoresha",
        },
        {
            question:
                "Uburemere ntarengwa bwemewe ntibushobora kurenga 1/2 cy'uburemere bw'ikinyabiziga gikurura nubw'umuyobozi kuri romoruki zikurikira:",
            options: [
                "a)Romoruki ifite feri y'urugendo",
                "b)Romoruki idafite feri y'urugendo",
                "c)Romoruki itarenza Kg 750",
                "d)Nta gisubizo kirimo",
            ],
            correct: 1,
            explanation: "Idafite",
        },
        {
            question:
                "Ibinyabiziga bifite ubugari bufite ibipimo bikurikira bigomba kugira amatara ndangaburumbarare:",
            options: [
                "a)Metero 2 na Cm 10",
                "b)Metero 2 na Cm 50",
                "c)Metero 3",
                "d)Metero 2",
            ],
            correct: 0,
            explanation: "Bisanzwe bizwi",
        },
        {
            question:
                "Nta tara na rimwe cyangwa akagarurarumuri bishobora kuba bifunze ku buryo igice cyabyo cyo hasi cyane kimurika kitaba kiri hasi y'ibipimo bikurikira kuva ku butaka igihe ikinyabiziga kidapakiye:",
            options: ["a)Cm 30", "b)Cm 40", "c)Cm 50", "d)Metero 1 na Cm 55"],
            correct: 1,
            explanation: "Kidapakiye 40",
        },
        {
            question:
                "Iyo ikinyabiziga gifite amatara abiri cyangwa menshi y'ubwoko bumwe ayo matara agomba kugira ibara rimwe n'ingufu zingana kandi akagomba gushyirwaho ku buryo buteganye uhereye ku murongo ugabanya ikinyabizigamo kabiri mu burebure bwacyo. Ariko ibi ntibikurikizwa ku matara akurikira:",
            options: [
                "a)Itara ndangamubyimba",
                "b)Itara ndangaburumbarare",
                "c)Itara ribonesha icyapa kiranga numero y'ikinyabiziga inyuma",
                "d)A na B byose nibyo",
            ],
            correct: 2,
            explanation: "Numero ya plaque",
        },
        {
            question:
                "Ni ryari ikinyabiziga gishobora kugenda mu muhanda moteri itaka cyangwa vitesi idakora:",
            options: [
                "a)Igihe kigenda ahamanuka",
                "b)Igihe gikuruwe n'ikindi kinyabiziga",
                "c)Igihe gifite feri y'urugendo",
                "d)Ibisubizo byose nibyo",
            ],
            correct: 1,
            explanation: "Ikinyabiziga gikuruwe gusa",
        },
        {
            question:
                "Ahari hejuru cyane y'ubuso bumurika h'amatara ndangambere na ndanganyuma ntihashobora kuba aharenze ibipimo bikurikira hejuru y'ubutaka iyo ikinyabiziga kidapakiye:",
            options: [
                "a)M1 na Cm 50",
                "b)M1 na Cm 75",
                "c)M1 na Cm 90",
                "d)M2 na Cm 10",
            ],
            correct: 2,
            explanation: "Nibyo bipimo bizwi",
        },
        {
            question:
                "Umurongo mugari wera udacagaguye ushobora gucibwa ku muhanda kugirango ugaragaze ibi bikurikira:",
            options: [
                "a)Inkombe mpimbano z'umuhanda",
                "b)Ahahagararwa umwanya muto n'umunini",
                "c)Ahanyura abayobozi b'amagare",
                "d)Nta gisubizo kirimo",
            ],
            correct: 0,
            explanation: "Inkombe",
        },
        {
            question:
                "Buri modoka cyangwa buri romoruki ikuruwe n'iyo modoka bishobora kugira itara risa n'icyatsi kibisi bituma umuyobozi yerekana ko yabonye ikimenyetso cy'uwitegura kumunyuraho. Iryo tara rigomba gushyirwa aha hakurikira:",
            options: [
                "a)Hafi y'inguni y'ibumoso bw'ikinyabiziga",
                "b)Inyuma hafi y'impera y'iburyo bw'ikinyabiziga",
                "c)Inyuma ahegereye inguni y'iburyo",
                "d)Nta gisubizo kirimo",
            ],
            correct: 3,
            explanation: "Ni inyuma hafi y'impera y'ibumoso",
        },
        {
            question:
                "Ibinyabiziga bikurikira bigomba kugira icyerekana umuvuduko kiri aho umuyobozi areba neza kandi kigahora kitabwaho kugirango kigume gukora neza:",
            options: [
                "a)Ibinyabiziga bifite umuvuduko nibura wa Km 60 mu isaha",
                "b)Ibinyabiziga bishobora kurenza Km 40 mu isaha",
                "c)Ibinyabiziga bishobora kurenza Km 30 mu isaha",
                "d)Ibinyabiziga bishobora kurenza Km 25 mu isaha",
            ],
            correct: 1,
            explanation: "Km 40",
        },
        {
            question:
                "Ubugari bw'imizigo yikorewe n'ipikipiki idafīte akanyabiziga ko kuruhande kimwe n'ubwa romoruki ikuruwe na bene icyo kinyabiziga ntibushobora kurenza ibipimo bikurikira:",
            options: [
                "a)M 1.25",
                "b)Cm 30",
                "c)Cm 75",
                "d)Nta gisubizo kirimo",
            ],
            correct: 0,
            explanation: "Idafite 1.25",
        },
        {
            question:
                "Ibinyabiziga bikurikira bigomba kugira itara ry'ubururu rimyatsa riboneka mu mpande zose:",
            options: [
                "a)Ibinyabiziga bifite ubugari burenga M 2 na Cm 10",
                "b)Ibinyabiziga bya police y'igihugu",
                "c)Ibinyabiziga ndakumirwa",
                "d)Ibisubizo byose ni ukuri",
            ],
            correct: 2,
            explanation: "Ndakumirwa",
        },
        {
            question:
                "Ibinyabiziga bihinga n'ibindi bikoresho byihariye bikoreshwa n'ibigo bipatana imirimo, iyo bigenda mu nzira nyabagendwa igihe cya nijoro cyangwa bitewe n'uko ibihe bimeze bitagishoboka kubona neza muri m 200 bishobora kugaragazwa inyuma n'amatara 2 atukura, bipfa kuba bitarenza ibipimo bikurikira:",
            options: [
                "a)Kutarenza umuvuduko wa Km 20 mu isaha",
                "b)Uburebure bwabyo habariwemo ibyo bitwaye bukaba butarengeje M 6",
                "c)Uburebure ntarengwa ntiburenga M 8",
                "d)A na B n'ibusibo by'ukuri",
            ],
            correct: 3,
            explanation: "Km 20 M 6",
        },
        {
            question:
                "Iyo romoruki iziritse ku kinyamitende, velomoteri n'amapikipiki bidafite akanyabiziga ko kuruhande uretse ikinyamitende na velomoteri bidafite umuyobozi, iyo uburumbarare bwayo cyangwa bw'ibyo yikoreye bituma itara ry'ikinyabiziga gikurura ritagaragara igihe bitagishoboka kubona neza muri m 200 bigomba kugaragazwa ku buryo bukurikira:",
            options: [
                "a)Itara ryera cg ry'umuhondo cg risa n'icunga rihishije riri kuri romoruki inyuma",
                "b)Itara ry'icyatsi cg ry'umohondo cg risa n'icunga rihishije riri kuri romoruki inyuma",
                "c)A na B ni ibisubizo by'ukuri",
                "d)Nta gisubizo kirimo",
            ],
            correct: 0,
            explanation: "Ryera ...",
        },
        {
            question:
                "Ku kinyabiziga cyangwa ibinyabiziga bikururana igice kirenga ku biziga ntikigomba kurenga ibipimo bikurikira:",
            options: [
                "a)Inyuma ni M 3 na Cm 50",
                "b)Imbere ni M 1 na Cm 70",
                "c)A na B ni ibisubizo by'ukuri",
                "d)Nta gisubizo kirimo",
            ],
            correct: 0,
            explanation: "2.70 na 3.50",
        },
        {
            question:
                "Iyo amatara y'ikinyabiziga agomba gucanwa kandi igihe imizigo isumba impera y'ikinyabiziga ho metero irenga igice gihera cy'imizigo kigaragazwa ku buryo bukurikira:",
            options: [
                "a)Itara ritukura cg akagarurarumuri ku mutuku ku manywa",
                "b)Agatambaro gatukura gafite nibura Cm 50 z'uruhande mu ijoro",
                "c)Itara ry'umuhondo cg akagarurarumuri k'umuhondo",
                "d)Nta gisubizo kirimo",
            ],
            correct: 3,
            explanation: "",
        },
        {
            question:
                "Iyo imizigo igizwe n'ibinyampeke, ikawa, ipamba idatonoye, ibishara, ibyatsi, ibishami cyangwa ubwatsi bw'amatungo bidahambiriye uretse amapaki afunze, ubugari bwayo bushobora kugera ku bipimo bikurikira:",
            options: ["a)M 2.50", "b)M 2.75", "c)M 3", "d)Nta gisubizo kirimo"],
            correct: 1,
            explanation: "Idahambiriye 2.75",
        },
        {
            question:
                "Uretse mu mijyi kuyindi mihanda yagenywe na minisiteri ushinzwe gutwara ibintu n'abantu, uburemere ntarengwa bwemewe ku binyabiziga bifatanye bifite imitambiko itatu ni:",
            options: ["a)Toni 20", "b)Toni 16", "c)Toni 12", "d)Toni 10"],
            correct: 2,
            explanation: "Harimo makuzungu 12",
        },
        {
            question:
                "Buri modoka cyangwa buri romoruki ikuruwe n'iyo modoka bishobora kugira itara rituma umuyobozi yerekana ko yabonye ikimenyetso cy'uwitegura kumunyuraho. Iryo tara rifite amabara akurikira:",
            options: [
                "a)Umuhondo",
                "b)Icyatsi kibisi",
                "c)Umweru",
                "d)Umutuku",
            ],
            correct: 1,
            explanation: "Kumunyuraho icyatsi",
        },
        {
            question:
                "Ikinyabiziga cyangwa ibinyabiziga bikururana bifite imitambiko ibiri ikurikiranye mu bugari bwayo ni ukuvuga imitambiko yihindukiza kucyo ifungiyeho, uburebure bwabyo ntibugomba kurenza ibipimo bikurikira:",
            options: ["a)M 11", "b)M 10", "c)M 7", "d)Nta gisubizo kirimo"],
            correct: 2,
            explanation: "Byihindukiza M 7",
        },
        {
            question:
                "Bumwe muri ubu bwoko bwa feri ituma imodoka iguma aho iri uko yaba yikoreye kose ku muzamuko cyangwa ku gacuri bya 16%, imyanya ya feri igomba gufata igakomeza kwegera kuburyo bw'ibyuma niyo umuyobozi yaba atarimo:",
            options: [
                "a)Feri yo guhagarara umwanya munini",
                "b)Feri y'urugendo",
                "c)Feri yo gutabara",
                "d)Nta gisubizo kirimo",
            ],
            correct: 0,
            explanation: "Guhagarara",
        },
        {
            question:
                "Utugarurarumuri turi mu mbavu z'ikinyabiziga tugomba kugira ibara rikurikira:",
            options: [
                "a)Umweru",
                "b)Umuhondo",
                "c)Umutuku",
                "d)Nta gisubizo kirimo",
            ],
            correct: 1,
            explanation: "Umuhondo",
        },
        {
            question:
                "Romoruki zifite ubugari ntarengwa bwa cm 80 zishobora gushyirwaho akagarurarumuri kamwe gusa iyo zikuruwe n'ibinyabiziga bikurikira:",
            options: [
                "a)Velomoteri",
                "b)Ipikipiki idafite akanyabiziga ku ruhande",
                "c)Amavatiri y'ifasi",
                "d)Nta gisubizo kirimo",
            ],
            correct: 1,
            explanation: "Idafite",
        },
        {
            question:
                "Amatara maremare y'ibara ryera cyangwa ry'umuhondo agomba, nijoro igihe ijuru rikeye, kumurika mu muhanda mu ntera ya m 100 nibura imbere y'ikinyabiziga, ariko ku binyabiziga bifite moteri itarengeje za sentimetero kibe 125 iyo ntera igira ibipimo bikurikira:",
            options: ["a)M 200", "b)M 100", "c)M 85", "d)Nta gisubizo kirimo"],
            correct: 3,
            explanation: "Ni M 75",
        },
        {
            question:
                "Iyo banyuze iruhande rw'inkomyi abanyamaguru bagomba gukikira banyuze mu muhanda, abayobozi bagomba gusiga umwanya ufite ubugari bwa m I nibura hagati yabo nayo. Iyo ibyo bidashobora kubahirizwa kandi umunyamaguru akaba anyura hafi yiyo nkomyi, umuyobozi agomba kuyikikira afite umuvuduko utarengeje ibipimo bikurikira:",
            options: [
                "a)Km 10 mu isaha",
                "b)Km 20 mu isaha",
                "c)Km 30 mu isaha",
                "d)Nta gisubizo kirimo",
            ],
            correct: 3,
            explanation: "Ni Km 5",
        },
        {
            question:
                "Guhagarara akanya gato no guhagarara akanya kanini bibujijwe cyane cyane aha hakurikira:",
            options: [
                "a)Ku mihanda y'icyerekezo kimwe",
                "b)Mu ruhande rutenganye n'urwo ikindi kinyabiziga gihagazemo akanya kanini cg gato",
                "c)Ku mihanda ibisikanirwamo, iyo ubugari bw'umwanya w'ibinyabiziga ugomba gutuma bibisikana butagifite M 12",
                "d)Ibisubizo byose nibyo",
            ],
            correct: 1,
            explanation: "",
        },
    ],
    mathematics: [
        {
            question: "What is the derivative of x²?",
            options: ["2x", "x²", "2", "x"],
            correct: 0,
            explanation:
                "The derivative of x² is 2x using the power rule: d/dx(x^n) = nx^(n-1)",
        },
        {
            question: "What is the value of π (pi) approximately?",
            options: ["3.14159", "2.71828", "1.41421", "1.73205"],
            correct: 0,
            explanation:
                "π (pi) is approximately 3.14159, representing the ratio of a circle's circumference to its diameter",
        },
        {
            question: "What is the solution to 2x + 5 = 13?",
            options: ["x = 4", "x = 3", "x = 5", "x = 6"],
            correct: 0,
            explanation:
                "Solving 2x + 5 = 13: subtract 5 from both sides (2x = 8), then divide by 2 (x = 4)",
        },
        {
            question: "What is 5! (5 factorial)?",
            options: ["120", "25", "15", "100"],
            correct: 0,
            explanation: "5! = 5 × 4 × 3 × 2 × 1 = 120",
        },
        {
            question: "What is the area of a circle with radius 3?",
            options: ["9π", "6π", "3π", "12π"],
            correct: 0,
            explanation: "Area of circle = πr², so with radius 3: π × 3² = 9π",
        },
    ],
    science: [
        {
            question: "What is the chemical symbol for Gold?",
            options: ["Au", "Ag", "Go", "Gd"],
            correct: 0,
            explanation: "Au comes from the Latin word 'aurum' meaning gold",
        },
        {
            question: "What is the speed of light in vacuum?",
            options: [
                "3 × 10⁸ m/s",
                "3 × 10⁶ m/s",
                "3 × 10¹⁰ m/s",
                "3 × 10⁷ m/s",
            ],
            correct: 0,
            explanation:
                "The speed of light in vacuum is approximately 299,792,458 m/s, commonly rounded to 3 × 10⁸ m/s",
        },
        {
            question: "How many chambers does a human heart have?",
            options: ["4", "2", "3", "6"],
            correct: 0,
            explanation:
                "The human heart has 4 chambers: two atria (upper chambers) and two ventricles (lower chambers)",
        },
        {
            question: "What gas do plants absorb during photosynthesis?",
            options: ["Carbon Dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
            correct: 0,
            explanation:
                "Plants absorb CO₂ during photosynthesis and release oxygen as a byproduct",
        },
        {
            question: "What is the hardest natural substance?",
            options: ["Diamond", "Quartz", "Steel", "Titanium"],
            correct: 0,
            explanation:
                "Diamond is the hardest naturally occurring substance, rating 10 on the Mohs hardness scale",
        },
    ],
    programming: [
        {
            question: "What does HTML stand for?",
            options: [
                "HyperText Markup Language",
                "High Tech Modern Language",
                "Home Tool Markup Language",
                "Hyper Transfer Markup Language",
            ],
            correct: 0,
            explanation:
                "HTML stands for HyperText Markup Language, used to create web pages",
        },
        {
            question: "Which of these is a programming language?",
            options: ["Python", "HTML", "CSS", "JSON"],
            correct: 0,
            explanation:
                "Python is a programming language, while HTML and CSS are markup/styling languages, and JSON is a data format",
        },
        {
            question: "What does CPU stand for?",
            options: [
                "Central Processing Unit",
                "Computer Personal Unit",
                "Central Program Unit",
                "Computer Processing Unit",
            ],
            correct: 0,
            explanation:
                "CPU stands for Central Processing Unit, often called the 'brain' of the computer",
        },
        {
            question: "In programming, what is a 'bug'?",
            options: [
                "An error in code",
                "A feature",
                "A comment",
                "A variable",
            ],
            correct: 0,
            explanation:
                "A bug is an error, flaw, or fault in a computer program that causes incorrect or unexpected results",
        },
        {
            question: "What is the binary representation of decimal 5?",
            options: ["101", "110", "100", "111"],
            correct: 0,
            explanation: "In binary: 5 = 4 + 1 = 2² + 2⁰ = 101₂",
        },
    ],
    general: [
        {
            question: "What is the capital of Rwanda?",
            options: ["Kigali", "Butare", "Gisenyi", "Ruhengeri"],
            correct: 0,
            explanation: "Kigali is the capital and largest city of Rwanda",
        },
        {
            question: "How many continents are there?",
            options: ["7", "5", "6", "8"],
            correct: 0,
            explanation:
                "There are 7 continents: Asia, Africa, North America, South America, Antarctica, Europe, and Australia",
        },
        {
            question: "Who wrote 'Romeo and Juliet'?",
            options: [
                "William Shakespeare",
                "Charles Dickens",
                "Mark Twain",
                "Jane Austen",
            ],
            correct: 0,
            explanation:
                "Romeo and Juliet is a tragedy written by William Shakespeare in the early part of his career",
        },
        {
            question: "What is the largest ocean on Earth?",
            options: [
                "Pacific Ocean",
                "Atlantic Ocean",
                "Indian Ocean",
                "Arctic Ocean",
            ],
            correct: 0,
            explanation:
                "The Pacific Ocean is the largest and deepest ocean on Earth, covering about one-third of the planet's surface",
        },
        {
            question: "In which year did World War II end?",
            options: ["1945", "1944", "1946", "1943"],
            correct: 0,
            explanation:
                "World War II ended in 1945 with the surrender of Japan in September",
        },
    ],
};


app.get('/api/courses/:course', (req, res) => {
    const course = req.params.course;
    if (!questionBanks[course]) {
        return res.status(404).json({ error: 'Course not found' });
    }
    // Randomize questions
    const questions = [...questionBanks[course]];
    const shuffled = [];
    const count = Math.min(20, questions.length);
    for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * questions.length);
        shuffled.push(questions.splice(randomIndex, 1)[0]);
    }
    res.json({ questions: shuffled });
});

app.use(express.static("public"))

app.listen(process.env.PORT || 3000, () => console.log(`Node.js server on http://localhost:${process.env.PORT}`));