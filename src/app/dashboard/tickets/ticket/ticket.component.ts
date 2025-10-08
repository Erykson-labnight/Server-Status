import { Component, input, signal, output } from '@angular/core';
import { ticketInput } from '../tickets.model';


@Component({
  selector: 'app-ticket',
  standalone: true,
  imports: [],
  templateUrl: './ticket.component.html',
  styleUrl: './ticket.component.css'
})
export class TicketComponent {
  data= input.required<ticketInput>()
  close= output()
  detailVisible= signal(false)

  onToggleDetails(){
    //this.detailVisible.set(!this.detailVisible)
    this.detailVisible.update((wasVisible)=> !wasVisible)
  }

  onMarked(){
    this.close.emit()
  }  

}
