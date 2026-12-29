**English** · [Português](montagem.md)

# Assembly of the low-cost machine

Keep the [3D model](https://evon09.github.io/Drink-Ai/docs/modelo.html?v=8&lang=en) open next to this, and drag “Pull the parts apart” to see where each one goes.

> [!WARNING]
> None of this has been printed, built or powered yet, and the program that picks the flavor does not exist. Ask someone who knows electronics to look at the board before you power it.

## Before you start

### See what it will cost

- Buying everything: about €76, with a whole roll of filament.
- If you already have a motor and a driver: about €60. If you also have a 12 V, 2 A supply with the same plug: about €47.
- Prices from December 2026, without shipping, solder and masking tape. The filament you actually use is worth about €10 of the roll.

### Measure the bottles and the glass

- All eight bottles must be the same, 0.5 L water or soda bottles.
- The ring fits a 66 mm diameter. If yours is different, change “Diâmetro da garrafa” in the 3D model before printing.
- The glass can be up to 14 cm tall and 8 cm wide.

### Print one pump first

- Start with the pump plate, one rotor and four rollers.
- Build it with 30 cm of tube, as in the pump steps, and hold the rotor in place with your hand.
- Blow into one end: no air may get through, with the rotor in any position.
- Air gets through: print rollers 0.2 mm larger. Hard to turn: 0.2 mm smaller.
- Only then print the rest.

### Check how each print sits

- Everything fits a 220 × 220 mm bed. The largest is the base, at 20 cm.
- The files already lie the right way: do not rotate the parts.
- Before each one, check in the slicer preview that it sits flat on the bed.
- Rollers: upright, 0.12 mm layers, 100% solid and with a 5 mm brim, because they are thin.

### Cut the perfboard

- From 70 × 90 mm down to 52 × 75 mm.
- Clamp the board to the bench, saw slowly between two rows of holes and sand the edge.
- Wear goggles and a mask: fiberglass dust is an irritant.

## Step by step

### 1. Solder the sockets, the terminal and the pins

- Follow the board in the 3D model: ESP32 sockets on the left, driver sockets on the right, blue terminal on top.
- Also solder the MOTOR and CHAVE (switch) pins and the two jumper pins.
- To keep the sockets straight, plug in the ESP32 and the driver while you solder just the corners. Then take both out.
- Write MOTOR, CHAVE and 12 V next to each one, and + and − on the terminal.

### 2. Solder the converter and the capacitor

- The converter lies between the ESP32 sockets, underneath it. Yours can be larger than the drawn one: up to 22 mm wide and 8 mm tall.
- Capacitor: the light stripe is the negative. Positive leg on the terminal side.
- Trim the legs flush.

### 3. Wire the 12 V underneath

- Thick wire, under the board.
- Red: terminal + to the driver's VMOT, to the capacitor's + leg and to the converter's IN+.
- Black: terminal − to the GND next to VMOT, to the capacitor's − leg and to the converter's IN−.

### 4. Wire the 5 V and the ground

- Red: converter OUT+ to the ESP32's VIN, through the two jumper pins.
- Black: OUT− to the ESP32's GND, and from there to the driver's other GND, next to FLT.
- Never use the USB cable with the jumper on.

### 5. Wire the driver signals

- GPIO 19 → STEP. GPIO 18 → DIR. GPIO 4 → EN, to release the motor when it is idle.
- 3V3 → RST, SLP and M2, all three together. M0, M1 and FLT stay unwired.
- Read the names on your driver: EN and VMOT are at the same end.

### 6. Wire the MOTOR and CHAVE pins

- MOTOR, seen from the component side, left to right: B2, B1, A1, A2 of the driver. Underneath, the order is mirrored.
- CHAVE: one pin to GPIO 33, the other to the ESP32's GND.

### 7. Solder the power jack and check its polarity

- 25 cm of wire on the jack: red on the center pin, black on the outer one. Cover with electrical tape.
- With the bare ends apart, plug in the supply and measure: with the red probe on the positive you should read +12 V. If it reads −12 V, do not use that supply as it is.
- Unplug it from the wall. Only then fix the wires in the terminal: red on +, black on −. The other way around, the capacitor can burst.

### 8. Check the board and set 5.0 V

- Still without the ESP32 and the driver, wearing goggles and with the jumper on.
- With the multimeter on continuity: terminal + and − must not beep together, nor VIN and GND.
- Connect the 12 V to the terminal and turn the converter's trimpot until VIN reads 5.0 V. If it reads 0 V, stop and find the fault, without turning any further.
- Unplug from the wall.

### 9. Plug in the ESP32 and the driver

- Always with the supply unplugged from the wall.
- ESP32: antenna towards the driver, VIN pin in the 5 V socket.
- Driver: VMOT in the red 12 V socket. The other way around it burns.
- Stick the heatsink on the chip, without touching the pins.

### 10. Set the driver current

- Motor disconnected, 12 V on.
- Measure between the driver's trimpot and GND. Turn slowly to 0.50 V: about 1 A.
- If it runs too hot, the motor can soften the plastic around it, because it is enclosed. Only raise it if the motor lacks strength while pumping, and never above 0.60 V.
- Unplug from the wall.

### 11. Test the motor on the bench

- The shaft comes with the motor.
- In the 02-motor test, in this project's codigo folder, change PINO_EN from -1 to 4. Without that the motor stays on all the time and heats up.
- Upload over USB, with the supply unplugged and the jumper off. The USB port is hidden once it is built.
- Find the pairs: two wires that beep on the multimeter are one coil. One goes to B2 and B1, the other to A1 and A2.
- Take out the USB, put the jumper on and only then plug in the supply: one turn each way. If it only shakes, unplug the supply and swap the pairs.
- Leave the jumper on.

### 12. Put the rollers in the rotors

- Rotor upside down, four rollers in each.
- A dab of petroleum jelly on each pin: the roller turns freely and does not fall when you flip it.
- Wipe off any excess, because petroleum jelly swells the tube.
- Roller stuck? Sand the pin lightly.

### 13. Screw the pump plate to the column

- Column upright, with the glass alcove facing you.
- The lone screw post goes at the back.
- Three screws, from above. They cut their own thread in the plastic: stop as soon as they touch.

### 14. Cut and number the tubes

- Use food-grade silicone only.
- 1, 2 and 3: 60 cm. 4, 5 and 7: 55 cm. 6: 50 cm. 8: 45 cm.
- Odd numbers are on the right and even ones on the left, counting from back to front.
- Cut straight and put a numbered piece of tape near each end.

### 15. Run the tubes through the plate

- One per track, in the order of the 3D model.
- Feed the end down the hole next to the track. From under the column, pull it to the spout and push it out: leave 3 mm showing.
- 1, 4 and 5 go in the upper row of spouts. 6, 2, 3 and 7 in the lower one. 8 goes straight down, on the left.
- Lay the rest in the track without twisting it, and hold it at the edge between the two teeth.

### 16. Fit the eight rotors

- Dot on the head facing out.
- Turn it back and forth as you push, until the flange touches the plate.
- The tube must lie entirely behind the rollers, with no kink.

### 17. Test each pump with a puff

- Hold the rotor in place and blow into the tube: no air may get through.
- Turn the rotor once by hand and blow again.
- Air got through? Check whether the tube climbed in the track before you change the rollers.
- Leave every dot facing out at the end.

### 18. Solder and fit the switch

- Cut two 35 cm wires. Solder one to C and the other to NO, and cover them with electrical tape.
- At the other end, splice the lead with the 2-way plug.
- Pass the wires through the hole in the slot and press the switch in, lever up.

### 19. Hang the motor from the top plate

- Motor underneath, shaft coming out of the middle of the plate.
- Motor connector facing back, away from the alcove.
- Four screws from above. The heads must sit flush, so the arm can pass.

### 20. Fit the top plate with the motor

- Lower the motor cable first, through the square opening.
- Each rotor head goes into its hole, and the switch into its window.
- Press the edge next to each hook until all four click.
- Turn each head: its slot must continue the rails on the plate, with the dot facing out.

### 21. Fix the jack to the column

- Supply unplugged. Take the wires out of the terminal.
- Pass the wires in from the back of the column, then the jack.
- From inside, thread the nut over the wires and tighten it.

### 22. Slide the board into the rails of the base

- Check that the jumper is on.
- Components facing the glass, terminal on top.
- It slides into the groove and stands up, without screws.

### 23. Connect the three cables

- Lay the machine on its side on a cloth, with the base next to it.
- MOTOR: 4-way plug, in the order that worked in the test.
- CHAVE: 2-way plug, either way around.
- 12 V: red on the terminal's +, black on −. Tug gently to check.
- Tie the cables away from the motor, which gets hot.

### 24. Close the base from below

- The low wall of the base goes inside the alcove and centers the column.
- Check that no wire or tube is trapped at the edge.
- Three screws, from below. Stop as soon as they touch.

### 25. Put the arm on the ratchet

- Machine upright, unplugged.
- The large ring goes around the shaft and the small one on top of a pump.
- Seen from above, push the arm clockwise: it clicks at each pump. The other way, it locks.
- Check that both tongues spring back on their own. If not, run a thin blade through the slots.

### 26. Fit the moon in the arm

- Lower the moon into the small ring, pattern up.
- Turn it until its two pins drop into the rotor's slot.
- A dab of petroleum jelly on each pin helps.

### 27. Press the sun onto the motor shaft

- Line up the flat of the hole with the flat of the shaft.
- Mesh its teeth with the moon's and push straight down by hand.
- Loose: print it with “Furo do eixo” 0.1 mm smaller. Does not go in: 0.1 mm larger. Do not hammer it.

### 28. Check both directions by hand

- Unplugged, turn the sun slowly.
- Clockwise: the arm moves to the next pump.
- Counterclockwise: the arm stays put, the moon turns and the pump under it turns with it.
- If the arm moves back, check that both tongues move freely, without burrs.

### 29. Close the cover

- It covers the gears. Lower it straight and turn slowly until the four tabs drop into the notches on the edge of the plate.
- Turn a little further clockwise, until it clicks.
- To open it: unplug the supply, turn the other way and lift straight up. Does it not lift? Close it, plug in and unplug while it is pumping.
- Does it not go down? The moon stopped between two flavors. Unplugged, turn the sun clockwise until the arm clicks, then back until it locks.
- The machine does not stop by itself without the cover. With it off, never plug in the supply.

### 30. Drill the eight bottle caps

- Wear goggles. Put the cap on a piece of wood and clamp it, off the bottle.
- A 4 mm hole in the center for the tube, and a 1 mm one beside it to let air in.
- Without the air hole the bottle collapses and the dose drops. Remove the burrs and wash.

### 31. Clip the rings to the base

- Bring each ring in from the side and lower its tongue into the slot at the edge.
- They are only clipped on: lift the machine by the column, never by the rings or the cover, and without the bottles.

### 32. Place the bottles and the tubes

- Bottle 1 at the back right, 2 at the back left, and so on to 7 and 8 at the front.
- Run each tube through the cap with the same number, down to the bottom of the bottle.
- Fill only up to the line around the column, 145 mm above the table. Any higher and the liquid can siphon into the glass by itself.
- To remove a bottle, lift it out of the ring and pull it outwards.
- Write the flavor on each bottle, so nobody drinks the essence undiluted.
- Start with plain water, half a bottle in each.

### 33. Run the first test with water

- Cover closed, glass in place, 02-motor test uploaded. Only then plug in the supply.
- One way the arm clicks at each pump, eight per turn. The other way, the machine pumps where it stopped.
- Test for 5 minutes at most and let it cool: the motor is enclosed and the column softens with heat. If the column or the plate gets hot, stop and lower the driver current.
- The first turn after power-up is with DIR = HIGH: write down what it did.
- Unplug the supply, open the cover and look for drips at each pump. Dry it well and close it before you plug it in again.
- There is no off button and the test does not stop by itself: stay close and unplug the supply when you are done.

### 34. Write down the numbers for the program

- The full program for this machine does not exist yet. The test only proves the mechanics.
- One flavor forward: 45 degrees, or 400 microsteps.
- At the end, go 15 degrees further (133 microsteps) and come back the same 15. It is on the way back that the tongue locks in the tooth: if you go less, the arm can slip back to the previous flavor.
- The switch closes when the arm passes the back right. The next stop is bottle 3. Then come 5, 7, 8, 6, 4, 2 and 1, clockwise seen from above.
- Release the motor (EN, GPIO 4) whenever the machine stops.

### 35. Measure each pump's dose

- The 02-motor test does not help here: it does not pick the flavor. Do it by hand, with the supply unplugged and the cover off.
- Turn the sun clockwise to the pump you want to measure. Counterclockwise, it pumps.
- Fill the tube until it drips. Zero the scale with a small cup.
- Turn 30 times counterclockwise and weigh: 1 g of water is 1 ml.
- On paper, about 5 ml come out. Use your number, not the calculated one.
- Repeat for all eight, because each one comes out a little different.

### 36. Wash everything before you drink

- Run warm water with mild detergent through every tube, then plenty of clean water. While there is no program, turn the sun by hand, with the supply unplugged.
- Look at the tubes every month, from outside and in the pumps. Replace them at the first crack or drip: they pass close to the board.
- Wash again whenever you change an essence, and at least once a week. Idle for a few days? Throw away the first dose and wash: the essence sits in the tube.
- Only the tube and the bottle should touch the drink. Follow the dose on the label: 5 ml can be too much of a concentrated one.
- The cover comes off for washing, with the supply unplugged. Use warm water and wash it by hand: the dishwasher warps it.
- Wipe splashes off the plate right away and dry it before closing.

### 37. Take a rotor out in this order

1. Supply unplugged and a glass under the spouts.
2. Unscrew the cap and take the tube out of the bottle.
3. Open the cover and pull the sun, the moon and the arm up.
4. Release the four hooks, lift the plate with the motor and only then pull the rotor.

- With the level below the line on the column, only a few drops should fall. Above it, the bottle can drain into the glass.
