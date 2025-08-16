import { Component, inject, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, NgForm, Validators } from '@angular/forms';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { Router } from '@angular/router';
import { fuseAnimations } from '@fuse/animations';
import { FuseAlertType } from '@fuse/components/alert';
import { AuthCredentialsDto, AuthService, LoginResponseDto } from '@openapi/index';
// import { AuthService } from '@openapi/api/auth.service';
// import { AuthCredentialsDto } from '@openapi/model/authCredentialsDto';
import { ToastrService } from 'ngx-toastr';

@Component({
    selector: 'auth-sign-in',
    templateUrl: './sign-in.component.html',
    encapsulation: ViewEncapsulation.None,
    animations: fuseAnimations,
})
export class AuthSignInComponent implements OnInit {
    @ViewChild('signInNgForm') signInNgForm: NgForm;
    notify = inject(ToastrService);

    alert: { type: FuseAlertType; message: string } = {
        type: 'success',
        message: '',
    };
    loginForm: UntypedFormGroup;
    showAlert: boolean = false;
    check: boolean = false;

    constructor(
        private _authService: AuthService,
        private _formBuilder: UntypedFormBuilder,
        private _router: Router
    ) {}

    ngOnInit(): void {
        this.initializeForm();
    }

    initializeForm() {
        this.loginForm = this._formBuilder.group({
            emailAddress: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required],
            rememberMe: [false],
        });
    }

    signIn(): void {
        // Return if the form is invalid
        if (this.loginForm.invalid) {
            return;
        }

        this.loginForm.disable();

        // Hide the alert
        this.showAlert = false;

        const input: AuthCredentialsDto = {
            emailAddress: this.form.emailAddress.value,
            password: this.form.password.value,
        };

        this._authService.login(input).subscribe({
            next: (res: LoginResponseDto): void => {
                if (res.accessToken) {
                    localStorage.setItem('access_token', res.accessToken);
                    this._router.navigate(['/']);
                }
            },
            error: (err): void => {
                this.notify.error('An Error Occurred ' + err.message);
                this.loginForm.enable();
            },
        });
    }

    get form() {
        return this.loginForm.controls;
    }
    checkBox(event: MatCheckboxChange) {
        this.check = event.checked;
        console.log(event.checked);
    }
}
