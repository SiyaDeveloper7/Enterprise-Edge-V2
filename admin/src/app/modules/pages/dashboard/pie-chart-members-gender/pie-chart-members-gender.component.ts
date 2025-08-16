import { Component, Injector, OnInit } from '@angular/core';
import { MemberService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { ApexOptions } from 'ng-apexcharts';

@Component({
  selector: 'app-pie-chart-members-gender',
  templateUrl: './pie-chart-members-gender.component.html',
  styleUrls: ['./pie-chart-members-gender.component.scss']
})
export class PieChartMembersGenderComponent extends AppBaseComponent implements OnInit {
  pieChartSummary: ApexOptions | null = null;

  constructor(
    injector: Injector,
    private memberService: MemberService,
  ) { super(injector); }

  ngOnInit(): void {
    this.loadPieData();
  }

  async loadPieData() {
    this.memberService.genderDistribution().subscribe({
      next: (response) => {
        const labels = response.map(d => d.gender);
        const counts = response.map(d => d.count);

        this.pieChartSummary = {
          series: counts,
          chart: {
            type: 'pie',
            width: 450
          },
          labels: labels,
          responsive: [
            {
              breakpoint: 480,
              options: {
                chart: {
                  width: 300
                },
                legend: {
                  position: 'bottom'
                },
                pie: {
                  expandOnClick: true
                }
              }
            }
          ],
          legend: {
            position: 'right'
          },
          // title: {
          //     text: 'Member Distribution by Gender',
          //     align: 'center',
          //     style: { fontSize: '20px' }
          //   },
        };
      },
      error: (error) => {
        this.notify.error("Error loading chart data");
      }
    });
  }
}
