import { Controller, Get, Post } from '@nestjs/common';
import { MemberService } from './member.service';
import { ApiOkResponse } from '@nestjs/swagger';
import { Member } from './entities/member.entity';

@Controller('member')
export class MemberController {
  constructor(private readonly memberService: MemberService) {}

  @Get('members')
  @ApiOkResponse({ type: Member, isArray: true })
  getAllMembers() {
    return this.memberService.getAllMembers();
  }
  @Post('join')
  joinMember() {
    // return this.memberService.joinMember();
  }
  @Post('remove-member')
  removeMember() {
    // return this.memberService.removeMember();
  }

  @Post('change-role')
  changeRole() {
    // return this.memberService.changeRole();
  }

  @Post('get-my-info')
  getMyInfo() {
    // return this.memberService.getMyInfo();
  }
}
