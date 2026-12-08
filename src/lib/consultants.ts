const I = (id: string) => '/images/' + id + '.webp';
export const POS: Record<string, string> = { 'Eglė Lukinaitė-Vaičiurgienė': '38% 30%', 'Tomas Knabikas': '56% 30%', 'Vincas Latakas': '50% 28%', 'Violeta Katilienė': '50% 20%', 'Svetlana Volujevič': '50% 25%' };
export const raw: { name: string; photo?: string; text: string; where: string; email: string; phone: string; web?: string; webHref?: string }[] = [
  { name: 'Akvilė Stunžėnaitė', photo: I('59b1e63947c77af6f4c35a0413098986'), text: 'Tikiu, kad santykis gydo. Aš juo mėgaujuosi, nes per santykį su klientu randu ir dalelę savęs. Terapijoje ieškau būdų dialogiškumui ir atviram kontaktui. Susitikime.', where: 'Konsultuoju gyvai Vilniuje ir nuotoliu.', email: 'akvile.terapija@gmail.com', phone: '+370 645 29736' },
  { name: 'Severija Tarailienė', photo: I('30a49ad9120c7fe0a9e6d42c860254ad'), text: '', where: 'Konsultuoju gyvai Vilniuje ir nuotoliu.', email: 'severija@gmail.com', phone: '+370 674 38305', web: 'www.taptisavimi.lt', webHref: 'http://www.taptisavimi.lt' },
  { name: 'Vincas Latakas', photo: I('16b39b20fccc2c911b8cb6d9455754d8'), text: 'Dirbu individualiai ir su poromis.', where: 'Konsultuoju gyvai Vilniuje ir nuotoliu.', email: 'vincas@latakas.eu', phone: '+370 616 77583', web: 'www.latakas.eu', webHref: 'https://latakas.eu/vincas/' },
  { name: 'Elona Berniūnienė', photo: I('dd6e332cff0c48544e7ec9803109f43e'), text: '', where: 'Konsultacijos gyvai Utenoje ir nuotoliu.', email: 'elonaber@gmail.com', phone: '+370 686 88728' },
  { name: 'Svetlana Volujevič', photo: I('bac7376c1c37a3c06119c898900d9d4e'), text: 'Psichoterapinio darbo sritys: priklausomybės, trauminės patirtys, krizės, tarpasmeninių santykių ir santykio su savimi sunkumai, savęs pažinimas, priėmimas, nepagydomos ligos (diagnozės) priėmimas, susigyvenimas su ja.', where: 'Konsultuoju gyvai Vilniuje.', email: 'svetlana.volujevic@gmail.com', phone: '+370 699 64931' },
  { name: 'Aušra Stumbrytė', photo: I('6476ac8aca1f45a5ada39d98ec2e2484'), text: '', where: 'Konsultuoju gyvai Vilniuje ir nuotoliu.', email: 'stumbryte.ausra@gmail.com', phone: '+370 623 79611' },
  { name: 'Eglė Varevičiūtė', photo: I('4826071e83a795bf42416d571874fd4b'), text: '', where: 'Konsultuoju gyvai Vilniuje ir nuotoliu.', email: 'egle.vareviciute@gmail.com', phone: '+370 699 20322' },
  { name: 'Justina Petronė', photo: I('e69e7b37d9a22e52d13db18beca1ca73'), text: 'Kviečiu kreiptis asmeninei psichoterapijai, poros psichoterapijai arba dalyvauti psichoterapinėje grupėje.', where: 'Konsultuoju gyvai Vilniuje ir nuotoliu.', email: 'justina.petrone@gmail.com', phone: '+370 682 68043' },
  { name: 'Violeta Katilienė', photo: I('8cea75bfb8e078e850c9df644c94d58c'), text: 'Teikiu individualias konsultacijas asmenims nuo 16 metų.\nDomėjimosi sritys – tarpasmeniniai santykiai, kriziniai išgyvenimai, valgymo sutrikimai.', where: 'Konsultuoju gyvai Vilniuje ir nuotoliu.', email: 'violetos78@gmail.com', phone: '+370 615 21051' },
  { name: 'Gintė Jasienė', photo: I('37cbe3406fd24037229764232344af45'), text: 'Kviečiu kreiptis individualiai psichoterapijai Vilniuje.', where: '', email: 'ginteja@gmail.com', phone: '+370 652 20927' },
  { name: 'Augustas Čičelis', photo: I('32db9a129426a024c7b32254d4ea6aa6'), text: '', where: 'Konsultuoju gyvai Vilniuje ir nuotoliu.', email: 'augustas@isgirsti.lt', phone: '+370 684 12216' },
  { name: 'Tomas Knabikas', photo: I('4f8e97bb34a3450cdf0727b14e748b60'), text: '', where: 'Konsultuoju gyvai Vilniuje ir nuotoliu.', email: 't.knabikas@gmail.com', phone: '+370 602 09276' },
  { name: 'Eglė Lukinaitė-Vaičiurgienė', photo: I('79a73a083e7659d265535d55371866ac'), text: 'Kviečiu kreiptis individualiai psichoterapijai Vilniuje ir nuotoliu.', where: '', email: 'info@rysyje.lt', phone: '+370 684 09704' },
  { name: 'Greta Girdenė', photo: I('d8196a64fdea0f05f93531b3c866f609'), text: 'Susitikime individualiai psichoterapijai Vilniuje, gyvai ir nuotoliu.', where: '', email: 'greta.girdene@outlook.com', phone: '+370 618 38945' },
];

/** Face centre (fraction of image width/height, auto-detected) and image size. */
export const FACE: Record<string, [number, number, number, number]> = {
  'Akvilė Stunžėnaitė': [0.46, 0.39, 720, 480], 'Severija Tarailienė': [0.64, 0.22, 720, 1081], 'Vincas Latakas': [0.40, 0.32, 720, 959],
  'Elona Berniūnienė': [0.45, 0.39, 720, 480], 'Svetlana Volujevič': [0.50, 0.41, 720, 960], 'Aušra Stumbrytė': [0.51, 0.47, 252, 355],
  'Eglė Varevičiūtė': [0.61, 0.33, 720, 1080], 'Justina Petronė': [0.49, 0.30, 252, 377], 'Violeta Katilienė': [0.44, 0.36, 252, 377],
  'Gintė Jasienė': [0.54, 0.44, 720, 591], 'Augustas Čičelis': [0.60, 0.33, 720, 480], 'Tomas Knabikas': [0.54, 0.44, 720, 481],
  'Eglė Lukinaitė-Vaičiurgienė': [0.54, 0.47, 720, 1001], 'Greta Girdenė': [0.49, 0.27, 720, 1110],
};

/** object-position that puts the face in the centre of a box of the given width/height (object-fit: cover). */
export function facePos(name: string, boxW: number, boxH: number, fallback = '50% 18%'): string {
  const f = FACE[name];
  if (!f) return fallback;
  const [cx, cy, w, h] = f;
  const s = Math.max(boxW / w, boxH / h);
  const axis = (c: number, size: number, box: number) => {
    const extra = size * s - box;
    if (extra < 1) return 50;
    return Math.round(Math.min(1, Math.max(0, (c * size * s - box / 2) / extra)) * 100);
  };
  return `${axis(cx, w, boxW)}% ${axis(cy, h, boxH)}%`;
}
