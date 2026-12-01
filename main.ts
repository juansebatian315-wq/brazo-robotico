input.onGesture(Gesture.TiltRight, function () {
    radio.sendString("Derecha ")
})
input.onGesture(Gesture.TiltLeft, function () {
    radio.sendString("Izquierda ")
})
basic.showIcon(IconNames.Yes)
radio.setGroup(1)
