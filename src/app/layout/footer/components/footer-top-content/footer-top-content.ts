import { Component } from '@angular/core';
import { Icon } from "../../../../shared/components/icon/icon";
import { VerticalLineRule } from "../../../../shared/components/vertical-line-rule/vertical-line-rule";
import { StaffContact } from "../../../../shared/components/staff-contact/staff-contact";
import { Button } from "../../../../shared/components/button/button";

@Component({
  selector: 'app-footer-top-content',
  imports: [Icon, VerticalLineRule, StaffContact, Button],
  templateUrl: './footer-top-content.html',
  styleUrl: './footer-top-content.scss'
})
export class FooterTopContent {

}
