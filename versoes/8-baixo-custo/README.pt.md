[English](README.md) · **Português**

# 8. Baixo custo

<img src="foto.png" width="420" alt="Máquina redonda com oito garrafas em volta">

Um motor só para oito sabores. Num sentido ele leva a lua até o sabor; no outro, gira a bomba embaixo dela. As garrafas são de água, reaproveitadas, e tudo é impresso com um rolo só.

**[Girar em 3D](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=8&lang=pt)** · **[Montagem passo a passo](montagem.md)** · **[Arquivos para imprimir](3d)**

| | Baixo custo | Jardim em andares, um andar |
|---|---|---|
| Sabores | 8 | 10 |
| Motores | 1 | 2 |
| Parafusos | 10 | 27 |
| Filamento | um rolo | quatro rolos |
| Comprando tudo | cerca de 76 € | cerca de 202 € |
| Cresce depois | não | sim |

Os 76 € são de dezembro de 2026, com um rolo inteiro de filamento e sem frete. Já tem motor e driver? Cerca de 60 €. Tem também a fonte de 12 V com o mesmo plugue? Cerca de 47 €.

> [!WARNING]
> **Ainda não foi impressa, montada nem testada, e falta o programa que escolhe o sabor.** O teste [02-motor](../../codigo/02-motor) só prova a mecânica. Três cuidados que o desenho pede:
> - **Motor fechado esquenta.** Ligue o EN no GPIO 4, regule o driver em 0,50 V e teste por 5 minutos no máximo.
> - **Mangueira perto da placa.** Uma delas passa por cima, então procure pingos sempre com a fonte fora da tomada.
> - **Só use mangueira e essência vendidas como próprias para alimentos.**

## O que comprar

| Item | Quantidade |
|---|---|
| ESP32 DevKit V1 de 30 pinos | 1 |
| Motor NEMA17, corpo de até 48 mm | 1 |
| Driver DRV8825 com dissipador | 1 |
| Fonte de tomada 12 V, 2 A, plugue 5,5 × 2,1 mm, positivo no centro | 1 |
| Tomada DC de painel 5,5 × 2,1 mm, com porca | 1 |
| Mini conversor de 12 V para 5 V, 1 A ou mais | 1 |
| Microchave com alavanca, tipo KW12-3 | 1 |
| Capacitor de 100 µF, 35 V | 1 |
| Placa perfurada de fibra de vidro (FR4), 7 × 9 cm | 1 |
| Barra de pinos fêmea de 16 furos | 2 |
| Barra de pinos fêmea de 8 furos | 2 |
| Barra de pinos macho, 40 vias | 1 |
| Capinha de jumper | 1 |
| Borne de 2 vias, 5 mm | 1 |
| Cabinho com plugue fêmea de 2 vias, 2,54 mm | 1 |
| Fio de 0,5 mm², vermelho e preto | 50 cm + 50 cm |
| Fio fino de sinais, 26 AWG | 1,5 m |
| Mangueira de silicone alimentício 2 × 4 mm | 4,4 m |
| Garrafa PET de 0,5 L, reaproveitada | 8 |
| Parafuso M3 × 8 escareado | 10 |
| PETG, uma cor só | 615 g |

Mais solda sem chumbo, fita isolante, fita-crepe e um pouco de vaselina branca de farmácia.

## Peças para imprimir

Todas em PETG e de uma cor só, sem suporte, em qualquer impressora com mesa de 220 × 220 mm. Pode ser um rolo só, ou uma cor por peça: experimente as paletas no modelo 3D.

| Arquivo | Peça | Quantidade | Paredes | Preenchimento |
|---|---|---|---|---|
| [base](3d/stl/base.stl) | Base com jardim de areia | 1 | 3 | 20% |
| [coluna](3d/stl/coluna.stl) | Coluna com gruta para o copo | 1 | 3 | 15% |
| [prato](3d/stl/prato.stl) | Prato das oito bombas | 1 | 3 | 12% |
| [tampa](3d/stl/tampa.stl) | Tampa com trilhos de areia | 1 | 3 | 25% |
| [braco](3d/stl/braco.stl) | Braço da lua com dois trincos | 1 | 4 | 60% |
| [sol](3d/stl/sol.stl) | Sol: roda do motor | 1 | 4 | 30% |
| [lua](3d/stl/lua.stl) | Lua que escolhe o sabor | 1 | 3 | 30% |
| [cobertura](3d/stl/cobertura.stl) | Cobertura com jardim de ondas | 1 | 3 | 100% |
| [rotor](3d/stl/rotor.stl) | Rotor da bomba | 8 | 4 | 50% |
| [rolete](3d/stl/rolete.stl) | Rolete | 32 | 4 | 100%, camada de 0,12 mm |
| [aro](3d/stl/aro.stl) | Aro de garrafa | 8 | 3 | 20% |

- **Comece por uma bomba:** o prato, um rotor e quatro roletes. Só imprima o resto se ela segurar o sopro.
- **Roletes:** em pé, com aba (brim) de 5 mm. Nas mesas prontas eles vão junto de outras peças; se o seu fatiador não aceitar camada diferente na mesma mesa, imprima os 32 à parte.
- **Mesas prontas:** as oito em [3d](3d) fazem a máquina inteira.
