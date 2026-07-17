import { Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlightBackgroundColor]',
})
export class HighlightBackgroundColor implements OnInit {
  constructor(private elementRef: ElementRef, private renderer: Renderer2) {
    console.log('elementRef', this.elementRef);
    // this.elementRef.nativeElement.style.backgroundColor = 'yellow';
  }
  ngOnInit(): void {
    this.backgroundColor = this.defaultColor;
  }

  @Input('appHighlightBackgroundColor') defaultColor?: string ;
  @Input() highlightColor?: string ;

  @HostListener('mouseenter' )
  onmouseenter() {
    // this.renderer.setStyle(this.elementRef.nativeElement, 'backgroundColor', "darkblue");
    if (!this.highlightColor) return ;
    this.backgroundColor = this.highlightColor;
  }

  @HostListener('mouseleave')
  onmouseleave() {
    if (!this.defaultColor) return ;
    this.backgroundColor = this.defaultColor;
    // this.renderer.setStyle(this.elementRef.nativeElement, 'backgroundColor', "blue");
  }

@HostBinding('style.backgroundColor') backgroundColor = this.defaultColor;

}
