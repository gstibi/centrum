import { Grid, Typography } from '@mui/material';
import React from 'react';

const PopisPreco = () => (
  <Grid container spacing={10}>
    <Grid item xs={12} sm={6}>
      <Typography variant="body1">
        Pastoračné centrum, ktoré už roky dýcha príbehom blahoslavenej Anny Kolesárovej,
        je obohatené o nový priestor – otvorený, svetlý a pripravený privítať každého pútnika.
        <br />
        <br />
        Nové priestory Centra pre mládež, ktoré dokážu prijať až 240 ľudí,
        otvárajú dvere väčším skupinám mladých i všetkým, ktorí túžia
        po chvíli duchovného odpočinku a načerpania z tohto prameňa milosti.
        Výstavbu centra podporili dobrodinci a dobrovoľníci; dielo, na ktorom sa zjednotili
        mnohé ruky a srdcia, si dosiaľ vyžiadalo približne sedemsto päťdesiat tisíc eur.
        Okrem sály sa v Centre nachádzajú chýbajúce hygienické zariadenia a ďalšie priestory
        pre pútnikov a dobrovoľníkov. A my ďalej pokračujeme s dokončovacími prácami
        v exteriéri - vytvorenie parkoviska a terasy, ktorá bude prepájať Centrum s nádvorím radosti
        a Záhradou kráľovnej pokoja.
        <br />
        <br />
        Myšlienka nového centra vyrástla z potreby – že Domček
        už nedokázal kapacitne obsiahnuť všetkých, ktorí prichádzajú načerpať.
        Tešíme sa, že sa nám podarilo splniť tento sen a rozšíriť naše zázemie pre pútnikov.
        „Kým človek sníva sám, sen zostáva iba snom. Ak však snívajú viacerí spolu,
        je to začiatok novej
        skutočnosti. V jednote je obrovská sila,“ pripomenul otec Pavol Hudák.
      </Typography>
    </Grid>
    <Grid item xs={12} sm={6}>
      <iframe
        width="100%"
        height="305"
        src="https://www.youtube.com/embed/videoseries?list=PLMLfUrq3La3EMgAvquNie76S6ujCpNrMJ"
        title="YouTube video player"
        frameBorder="0"
        allowFullScreen
      />
    </Grid>
  </Grid>
);

export default PopisPreco;
