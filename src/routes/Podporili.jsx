import { Box, Typography, Link } from '@mui/material';
import React from 'react';
import NazovSekcie from '../components/NazovSekcie';

const Podporili = () => (
  <Box id="podporili">
    <NazovSekcie nazov="Poďakovanie sponzorom" />
    <Typography variant="body1">
      Za pomoc a spoluprácu ďakujeme generálnym sponzorom:
      Nadácia J. Murgaša, Bratislava a Ginka s.r.o., Košice a firmám i organizáciam:
      Košická arcidiecéza, Bratislavská arcidiecéza, Bistum Limburg, Jednota First
      Catholic Slovak Union, Unitet states conference of catholic bishops, Mopostav s.r.o.
      Lukáčovce, Ventum s.r.o., RECHT architekt Stará Ľubovňa, Bystrý dom Široké,
      HERplast s.r.o. Oravská Polhora, Stolárstvo Redon Zákamenné, Silvester Kramár Malatiná,
      KOBA STEEL s.r.o. Valaliky, Agnes optik Košice, Deliver IT s.r.o. Pezinok,
      U.S.Steel Košice, Labaš s.r.o. Košice, Mydesign Michalovce, Fragola Snina,
      Datacomp s.r.o. Košice, EM garden Michalovce, Okrasné dreviny Ondo Michalovce,
      Nadácia Tesco, Ariesteam s.r.o. Košice, BeANT s.r.o., Ing. Vladimír Kušnír – Eltex Sobrance,
      Ing. Roman Kormucik Geodézia, Maria Soltés Chocolaterie Vysoká nad Uhom,
      U blonďáka Vysoká nad Uhom, Ján Kováč výtvarník Sobrance,
      Kavent s.r.o. Záborské a mnohým bohuznámycm dobrodincom.

      <p>
        Výstavba centra pre mládež je „Realizovaná s finančnou podporou
        predsedu vlády Slovenskej republiky“.
        {' '}
        <span>
          <Link href="https://drive.google.com/file/d/1i8yhAGowzf96Rr_CtZfvp548vt_wMQiX/view?usp=sharing" target="_blank">Zmluva o dielo.</Link>
        </span>
      </p>
    </Typography>
  </Box>
);

export default Podporili;
