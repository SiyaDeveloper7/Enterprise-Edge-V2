import { Component, Injector, OnInit } from '@angular/core';
import { MemberService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { ApexOptions } from 'ng-apexcharts';

@Component({
  selector: 'app-chart-members-municipality',
  templateUrl: './chart-members-municipality.component.html',
  styleUrls: ['./chart-members-municipality.component.scss']
})
export class ChartMembersMunicipalityComponent extends AppBaseComponent implements OnInit {
  chartOptions: ApexOptions | null = null;

  constructor(
    injector: Injector,
    private memberService: MemberService,
  ) { super(injector); }

  ngOnInit(): void {
    this.loadChartData();
  }

  async loadChartData() {
    this.memberService.approvedSubregionCount().subscribe({
      next: (response) => {
        const subregionsSet = new Set<string>();
        const provincesSet = new Set<string>();
  
        const matrix: Record<string, Record<string, number>> = {};
  
        response.forEach(({ province, subregion, count }) => {
          if (!matrix[subregion]) matrix[subregion] = {};
          matrix[subregion][province] = count;
          subregionsSet.add(subregion);
          provincesSet.add(province);
        });
  
        const provinces: string[] = Array.from(provincesSet);
        const subregions: string[] = Array.from(subregionsSet);
  
        const series = subregions.map((subregion: string) => ({
          name: subregion,
          data: provinces.map((province: string) => matrix[subregion][province] || 0),
        }));
        this.chartOptions = {
          series,
          chart: {
            type: 'bar',
            height: 400,
            stacked: true,
          },
          plotOptions: {
            bar: {
              horizontal: true,
            },
          },
          xaxis: {
            categories: provinces,
            title: { 
              text: 'Members',
              style: {
                fontSize: '14px',
                fontWeight: 'bold',
              },
            }
          },
          yaxis: {
            title: {
              text: 'Province',
              style: {
                fontSize: '14px',
                fontWeight: 'bold',
              }
            }
          },
          dataLabels: {
            enabled: false,
          },
          legend: {
            position: 'top',
            show: false
          },
          fill: {
            opacity: 1,
          },
        };
      },
      error: (error) => {
        this.notify.error('Error loading chart data');
      },
    });
  }
  
}