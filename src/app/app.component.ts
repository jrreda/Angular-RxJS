import {
  Component,
  DestroyRef,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { interval, map, Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  private destroyRef = inject(DestroyRef);

  clickCount = signal(0);
  clickCount$ = toObservable(this.clickCount);

  interval$ = interval(1000);
  intervalSignal = toSignal(this.interval$, { initialValue: 0 });

  customInterval$ = new Observable((subscriber) => {
    let timesExceuted = 0;
    const interval = setInterval(() => {
      if (timesExceuted > 3) {
        clearInterval(interval);
        subscriber.complete();
        return;
      }

      console.log('Emitting new value...');
      subscriber.next({ message: 'new Value' });
      timesExceuted++;
    }, 200);
  });

  // constructor() {
  //   effect(() => {
  //     console.log(`Clicked button ${this.clickCount()} times`);
  //   });
  // }

  ngOnInit(): void {
    // const subscription = interval(1000).pipe(
    //   map(val => val * 2)
    // ).subscribe({
    //   next(value) {
    //     console.log(value);
    //   },
    // });
    // this.destroyRef.onDestroy(() => subscription.unsubscribe());

    this.customInterval$.subscribe({
      next: (val) => console.log(val),
      complete: () => console.log('Combleted!'),
    });

    const subscription = interval(1000).subscribe({
      next(value) {
        console.log(`Clicked button ${value} times`);
      },
    });
    this.destroyRef.onDestroy(() => subscription.unsubscribe());
  }

  onClick() {
    this.clickCount.update((prevCount) => prevCount + 1);
  }
}
