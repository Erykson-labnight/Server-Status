import { Component, DestroyRef, OnInit, effect, inject, signal } from '@angular/core';

@Component({
  selector: 'app-sstatus',
  standalone: true,
  imports: [],
  templateUrl: './sstatus.component.html',
  styleUrl: './sstatus.component.css'
})
export class SstatusComponent implements OnInit {
  //currentStatus: 'online' | 'offline' | 'unknown' = 'offline';
  currentStatus= signal<'online' | 'offline' | 'unknown'>('offline');
  //constructor(){}
  //private interval?: ReturnType<typeof setInterval>;
  private destroyRef= inject(DestroyRef);

  constructor(){
    effect(() => {
      console.log(this.currentStatus());
    })
  }
  ngOnInit(){
    const interval= setInterval(() => {
      console.log('OInit');
      const rnd= Math.random();

      if(rnd < 0.5){
        this.currentStatus.set('online')
      } else if (rnd < 0.9){
        this.currentStatus.set('offline') 
      } else {
        this.currentStatus.set('unknown') 
      }
    }, 5000);

    this.destroyRef.onDestroy(() => {
      clearInterval(interval);
    });
  }

  ngAfterViewInit(){
    console.log('After View Init');
  }

  /*ngOnDestroy(): void {
    clearTimeout(this.interval);
  }*/
}