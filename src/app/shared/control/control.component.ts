import { Component, ElementRef, HostBinding, inject,  HostListener, input, ViewEncapsulation, ContentChild, contentChild, afterRender, afterNextRender } from '@angular/core';

@Component({
  selector: 'app-control',
  standalone: true,
  imports: [],
  templateUrl: './control.component.html',
  styleUrl: './control.component.css',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: "control",
    //'(click)': 'onClicked()' 
  }
})
export class ControlComponent {
  //@HostBinding('class') className= 'control';
  constructor(){
    afterRender(() => {
      console.log('After Render');
    });

    afterNextRender(() => {
      console.log('After Next');
    });
    
  }
  @HostListener('click') onClicked(){
    console.log('Clicked!');
    console.log(this.el);
    console.log(this.control());
  }

  /*@ContentChild('input') private control?: ElementRef< HTMLInputElement | HTMLTextAreaElement>;*/
  label= input.required<string>();
  private el= inject(ElementRef);

  private control= contentChild<ElementRef< HTMLInputElement | HTMLTextAreaElement>>('input');
  
  
}
