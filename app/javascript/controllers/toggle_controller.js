import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="toggle"
export default class extends Controller {
  static targets = ["hideable", "show"]
  connect() {
  }

  call(event) {
    event.preventDefault()
    // if it showing, hide, if it show -> hide
    if (this.hideableTarget.classList.contains("d-none")) {
      // remove the d-none from sidebar
      this.hideableTarget.classList.remove("d-none")
      // add the d-none to the show button
      this.showTarget.classList.add("d-none")
    } else {
      // remove d-none from show button
      this.showTarget.classList.remove("d-none")
      // add d-none to sidebar
      this.hideableTarget.classList.add("d-none")
    }
  }

}
