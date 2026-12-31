**English** · [Português](README.pt.md)

# Print files

Made for an Ender-3 or similar, with a 220 × 220 mm bed, in **PETG**. Each ready-made plate uses a single color. They already carry walls and infill per part, but not every slicer reads that: check them against the table.

Broke a part? Click it in the [3D model](https://evon09.github.io/Drink-Ai/docs/modelo.html?lang=en) and download just that file. The print settings show up with it.

> [!WARNING]
> None of this has been printed yet. Start with the [test pump](uma-bomba-de-teste.3mf), build it and see if it draws water. The plinth, the base and the shell are 216 mm: they fit the bed, but **without a brim**.

**Another lid?** In [tampas](tampas) there are nine designs that go in place of the pond with stones. One of them has lights.

## Machine parts

| File | Part | Color | One floor | Each extra floor | Walls | Infill | Supports |
|---|---|---|---|---|---|---|---|
| [base](stl/base.stl) | Pebble base | white | 1 | 1 | 3 | 15% |  |
| [casca](stl/casca.stl) | Floor shell | white | 1 | 1 | 3 | 15% | yes |
| [mesa-torre](stl/mesa-torre.stl) | Tower table | white | 1 | 1 | 4 | 25% |  |
| [torre](stl/torre.stl) | Turning tower | aqua | 1 | 1 | 6 | 80% |  |
| [pescoco](stl/pescoco.stl) | Tower neck | aqua | 1 | 1 | 5 | 40% |  |
| [bucha](stl/bucha.stl) | Lower floor bushing | aqua | 1 |  | 5 | 60% |  |
| [eixo-garra](stl/eixo-garra.stl) | Shaft with claw | aqua |  | 1 | 6 | 60% |  |
| [pino-guia](stl/pino-guia.stl) | Guide pin | translucent blue | 8 | 4 | 6 | 100% |  |
| [fim-linha](stl/fim-linha.stl) | Top switch holder | aqua | 1 |  | 4 | 40% |  |
| [pinhao](stl/pinhao.stl) | Tower pinion | aqua | 1 |  | 5 | 100% |  |
| [lamina](stl/lamina.stl) | Motor blade | aqua | 1 | 1 | 6 | 100% |  |
| [lago](stl/lago.stl) | Pond with ripples | translucent blue | 1 |  | 3 | 20% |  |
| [bandeja](stl/bandeja.stl) | Cup pond | translucent blue | 1 |  | 3 | 15% |  |
| [gomo](stl/gomo.stl) | 166 mm bamboo segment, starts at the table | green | 1 |  | 4 | 30% | yes |
| [gomo-138](stl/gomo-138.stl) | 138 mm bamboo segment | green |  | 1, third floor only | 4 | 30% | yes |
| [bico](stl/bico.stl) | Bamboo with spout | green | 1 |  | 4 | 30% | yes |
| [broto](stl/broto.stl) | Bamboo shoot | green | 1 |  | 4 | 20% |  |
| [ponteira](stl/ponteira.stl) | 32-tube nozzle | green | 1 |  | 4 | 40% |  |
| [folha](stl/folha.stl) | Bottle lily pad | green | 5 | 1 per 2 bottles | 4 | 100% |  |
| [poste](stl/poste.stl) | 170 mm bamboo post, starts at the table | green |  | 1 per pad, second floor | 4 | 20% |  |
| [poste-142](stl/poste-142.stl) | 142 mm bamboo post | green |  | 1 per pad, third floor | 4 | 20% |  |
| [leitor](stl/leitor.stl) | Bottle reader | translucent blue | 10 | 1 per bottle | 3 | 40% |  |
| [etiqueta](stl/etiqueta.stl) | Bottle tag | green | 10 | 1 per bottle | 3 | 100% |  |
| [rodape](stl/rodape.stl) | Power plinth | white | 1 |  | 4 | 15% |  |
| [tampa-rede](stl/tampa-rede.stl) | Mains cover | yellow | 1 |  | 4 | 60% |  |
| [telhado](stl/telhado.stl) | Supply roof | yellow | 1 |  | 4 | 60% |  |
| [pedra](stl/pedra.stl) | Garden stone | white | 1 |  | 2 | 10% |  |
| [pedra-2](stl/pedra-2.stl) | Garden stone | white | 1 |  | 2 | 10% |  |
| [pedra-3](stl/pedra-3.stl) | Garden stone | white | 1 |  | 2 | 10% |  |
| [pedra-4](stl/pedra-4.stl) | Garden stone | white | 1 |  | 2 | 10% |  |

## Parts of each pump

| File | Part | Color | Per pump | Walls | Infill | Supports |
|---|---|---|---|---|---|---|
| [bomba-corpo](stl/bomba-corpo.stl) | Pump body | translucent blue | 1 | 4 | 30% |  |
| [acoplador](stl/acoplador.stl) | Slotted coupler | aqua | 1 | 5 | 60% |  |
| [rotor](stl/rotor.stl) | Rotor | aqua | 1 | 4 | 50% |  |
| [rotor-tampa](stl/rotor-tampa.stl) | Rotor cover | aqua | 1 | 4 | 50% |  |
| [rolete](stl/rolete.stl) | Roller | white | 4 | 4 | 100%, 0.12 mm layers |  |
| [bomba-tampa](stl/bomba-tampa.stl) | Pump cover | white | 1 | 3 | 30% |  |

- **Bottle pads:** 100% infill, so they do not leak. Test them with water before use.
- **Supply roof and mains cover:** they sit close to the 230 V. If you find a filament that does not spread flame, use it for these two.
- **Measure your supply** before printing the plinth, the roof and the cover. The drawing assumes 85 × 58 × 33 mm.
- **Shell:** supports only in the shallow recesses at the top.
- **Pump cover:** the outside goes on the bed, pins facing up. The tower also goes top face down.
- **Tower:** 6 walls and 80% infill, because it holds the motor at the end of its arm.
- **Reader and tag:** both are optional. Print the reader slowly: its thin tongues act as springs.
- **Blade, pinion and shaft with claw:** these take the most force. Print them slowly and hot.

## Ready-made plates

The whole set makes the machine in the model: **two floors, with 10 pumps below and 4 above**. For a single floor, delete the extra parts in the slicer or use the single files in [stl](stl).

| Plate | Color | Parts |
|---|---|---|
| [mesa01-branco-casca-do-andar](mesa01-branco-casca-do-andar.3mf) | white | Floor shell |
| [mesa02-branco-casca-do-andar](mesa02-branco-casca-do-andar.3mf) | white | Floor shell |
| [mesa03-branco-rodape-de-energia](mesa03-branco-rodape-de-energia.3mf) | white | Power plinth |
| [mesa04-branco-base-seixo](mesa04-branco-base-seixo.3mf) | white | Pebble base |
| [mesa05-branco-base-seixo](mesa05-branco-base-seixo.3mf) | white | Pebble base |
| [mesa06-branco-mesa-da-torre-e-mais](mesa06-branco-mesa-da-torre-e-mais.3mf) | white | Tower table, Garden stone × 3, Pump cover × 3, Roller × 29 |
| [mesa07-branco-mesa-da-torre-e-mais](mesa07-branco-mesa-da-torre-e-mais.3mf) | white | Tower table, Pump cover × 4, Garden stone, Roller × 13 |
| [mesa08-branco-tampa-da-bomba-e-mais](mesa08-branco-tampa-da-bomba-e-mais.3mf) | white | Pump cover × 7, Roller × 14 |
| [mesa09-azul-agua-torre-giratoria-e-mais](mesa09-azul-agua-torre-giratoria-e-mais.3mf) | aqua | Turning tower × 2, Motor blade × 2 |
| [mesa10-azul-agua-pescoco-da-torre-e-mais](mesa10-azul-agua-pescoco-da-torre-e-mais.3mf) | aqua | Tower neck × 2, Shaft with claw, Top switch holder, Lower floor bushing, Rotor cover × 5 |
| [mesa11-azul-agua-tampa-do-rotor-e-mais](mesa11-azul-agua-tampa-do-rotor-e-mais.3mf) | aqua | Rotor cover × 9, Rotor × 14, Slotted coupler × 3 |
| [mesa12-azul-agua-acoplador-com-fenda-e-mais](mesa12-azul-agua-acoplador-com-fenda-e-mais.3mf) | aqua | Slotted coupler × 11, Tower pinion |
| [mesa13-translucido-lago-com-ondas-e-mais](mesa13-translucido-lago-com-ondas-e-mais.3mf) | translucent blue | Pond with ripples, Guide pin |
| [mesa14-translucido-laguinho-do-copo-e-mais](mesa14-translucido-laguinho-do-copo-e-mais.3mf) | translucent blue | Cup pond, Bottle reader × 5, Pump body × 3, Guide pin × 3 |
| [mesa15-translucido-leitor-do-frasco-e-mais](mesa15-translucido-leitor-do-frasco-e-mais.3mf) | translucent blue | Bottle reader × 9, Pump body × 5, Guide pin × 4 |
| [mesa16-translucido-corpo-da-bomba-e-mais](mesa16-translucido-corpo-da-bomba-e-mais.3mf) | translucent blue | Pump body × 6, Guide pin × 4 |
| [mesa17-verde-vitoria-regia-dos-frascos-e-mais](mesa17-verde-vitoria-regia-dos-frascos-e-mais.3mf) | green | Bottle lily pad × 2, Bottle tag × 2, Bamboo segment, Bamboo shoot |
| [mesa18-verde-vitoria-regia-dos-frascos-e-mais](mesa18-verde-vitoria-regia-dos-frascos-e-mais.3mf) | green | Bottle lily pad × 2, Bottle tag × 2 |
| [mesa19-verde-vitoria-regia-dos-frascos-e-mais](mesa19-verde-vitoria-regia-dos-frascos-e-mais.3mf) | green | Bottle lily pad × 2, Bottle tag × 2 |
| [mesa20-verde-vitoria-regia-dos-frascos-e-mais](mesa20-verde-vitoria-regia-dos-frascos-e-mais.3mf) | green | Bottle lily pad, Bamboo with spout, Bottle tag × 3 |
| [mesa21-verde-etiqueta-do-frasco-e-mais](mesa21-verde-etiqueta-do-frasco-e-mais.3mf) | green | Bottle tag × 5, 32-tube nozzle, Bamboo post × 2 |
| [mesa22-amarelo-telhado-da-fonte-e-mais](mesa22-amarelo-telhado-da-fonte-e-mais.3mf) | yellow | Supply roof, Mains cover |
