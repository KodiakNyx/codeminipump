radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 1) {
        pins.digitalWritePin(DigitalPin.P1, 1)
    } else if (receivedNumber == 2) {
        pins.digitalWritePin(DigitalPin.P1, 0)
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    control.reset()
})
radio.setGroup(118)
