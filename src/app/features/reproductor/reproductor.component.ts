import { Component } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
        
@Component(
    {
        selector:'app-reproductor',
        templateUrl: 'reproductor.component.html',
        standalone: true,
        imports: [CardModule, ButtonModule]
    }
)
export class ReproductorComponent {

}